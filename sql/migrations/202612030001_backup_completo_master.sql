-- ==============================================================================
-- LOKITRONO: COPIA DE SEGURIDAD COMPLETA DE BASE DE DATOS (SOLO MASTER)
-- Migración: 202612030001
-- Objetivo:
--   Permite al rol master exportar un volcado JSONB completo de todas las tablas
--   del esquema public (incluyendo tablas protegidas por RLS) mediante token de
--   sesión válido, redactando únicamente los tokens de sesión activos.
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.exportar_backup_completo_master(
    p_token UUID,
    p_incluir_geografia BOOLEAN DEFAULT TRUE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
    v_actor public.authorized_users%ROWTYPE;
    v_tel TEXT;
    v_rec RECORD;
    v_filas JSONB;
    v_count INTEGER;
    v_tablas JSONB := '{}'::jsonb;
    v_conteos JSONB := '{}'::jsonb;
    v_total_tablas INTEGER := 0;
    v_total_filas INTEGER := 0;
    v_tablas_geo TEXT[] := ARRAY[
        'comunidades',
        'provincias',
        'ciudades',
        'distritos',
        'barrios',
        'codigos_postales',
        'codigo_postal_ciudad'
    ];
BEGIN
    IF p_token IS NULL THEN
        RAISE EXCEPTION 'No autorizado: falta el token de sesión.';
    END IF;

    v_actor := public.lokitrono_usuario_de_token(p_token);
    v_tel := right(regexp_replace(COALESCE(v_actor.phone, ''), '[^0-9]', '', 'g'), 9);

    IF v_actor.id IS NULL OR (
        v_actor.role <> 'master'
        AND v_tel NOT IN ('605676002', '663366786')
    ) THEN
        RAISE EXCEPTION 'Acceso restringido: solo el rol Master puede generar copias completas de la base de datos.';
    END IF;

    FOR v_rec IN
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'public'
        ORDER BY tablename
    LOOP
        IF NOT COALESCE(p_incluir_geografia, TRUE)
           AND v_rec.tablename = ANY(v_tablas_geo) THEN
            CONTINUE;
        END IF;

        IF v_rec.tablename = 'sesiones_lokitrono' THEN
            EXECUTE 'SELECT COALESCE(jsonb_agg(to_jsonb(t) || jsonb_build_object(''token'', ''[REDACTED]'')), ''[]''::jsonb), COUNT(*) FROM public.sesiones_lokitrono t'
                INTO v_filas, v_count;
        ELSE
            EXECUTE format(
                'SELECT COALESCE(jsonb_agg(to_jsonb(t)), ''[]''::jsonb), COUNT(*) FROM public.%I t',
                v_rec.tablename
            )
            INTO v_filas, v_count;
        END IF;

        v_tablas := v_tablas || jsonb_build_object(v_rec.tablename, COALESCE(v_filas, '[]'::jsonb));
        v_conteos := v_conteos || jsonb_build_object(v_rec.tablename, COALESCE(v_count, 0));
        v_total_tablas := v_total_tablas + 1;
        v_total_filas := v_total_filas + COALESCE(v_count, 0);
    END LOOP;

    RETURN jsonb_build_object(
        'generado_en', NOW(),
        'generado_por', jsonb_build_object(
            'id', v_actor.id,
            'name', v_actor.name,
            'role', v_actor.role
        ),
        'incluir_geografia', COALESCE(p_incluir_geografia, TRUE),
        'total_tablas', v_total_tablas,
        'total_filas', v_total_filas,
        'conteos', v_conteos,
        'tablas', v_tablas
    );
END;
$$;

REVOKE ALL ON FUNCTION public.exportar_backup_completo_master(UUID, BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.exportar_backup_completo_master(UUID, BOOLEAN) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';

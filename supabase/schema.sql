-- ============================================
-- BULTEX - Schema de Base de Datos
-- PostgreSQL con Supabase
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLAS
-- ============================================

-- Tabla: categorias
CREATE TABLE IF NOT EXISTS categorias (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  descripcion TEXT,
  imagen_url TEXT,
  orden INTEGER DEFAULT 0,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla: productos
CREATE TABLE IF NOT EXISTS productos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre VARCHAR(200) NOT NULL,
  slug VARCHAR(200) NOT NULL UNIQUE,
  descripcion TEXT,
  precio DECIMAL(10,2),
  categoria_id UUID REFERENCES categorias(id) ON DELETE SET NULL,
  imagen_principal TEXT,
  imagenes JSONB DEFAULT '[]',
  link_mercadolibre TEXT,
  link_whatsapp TEXT,
  atributos JSONB DEFAULT '{}',
  activo BOOLEAN DEFAULT true,
  destacado BOOLEAN DEFAULT false,
  orden INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla: mensajes_contacto
CREATE TABLE IF NOT EXISTS mensajes_contacto (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telefono VARCHAR(20),
  mensaje TEXT NOT NULL,
  leido BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla: configuracion
CREATE TABLE IF NOT EXISTS configuracion (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clave VARCHAR(100) NOT NULL UNIQUE,
  valor TEXT,
  tipo VARCHAR(50) DEFAULT 'text',
  descripcion TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla: admin_usuarios
CREATE TABLE IF NOT EXISTS admin_usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nombre VARCHAR(100),
  rol VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- ÍNDICES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_productos_categoria ON productos(categoria_id);
CREATE INDEX IF NOT EXISTS idx_productos_slug ON productos(slug);
CREATE INDEX IF NOT EXISTS idx_productos_activo ON productos(activo);
CREATE INDEX IF NOT EXISTS idx_categorias_slug ON categorias(slug);
CREATE INDEX IF NOT EXISTS idx_mensajes_leido ON mensajes_contacto(leido);
CREATE INDEX IF NOT EXISTS idx_configuracion_clave ON configuracion(clave);

-- ============================================
-- FUNCIONES Y TRIGGERS
-- ============================================

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at
DROP TRIGGER IF EXISTS update_categorias_updated_at ON categorias;
CREATE TRIGGER update_categorias_updated_at
  BEFORE UPDATE ON categorias
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_productos_updated_at ON productos;
CREATE TRIGGER update_productos_updated_at
  BEFORE UPDATE ON productos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_configuracion_updated_at ON configuracion;
CREATE TRIGGER update_configuracion_updated_at
  BEFORE UPDATE ON configuracion
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS en todas las tablas
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE mensajes_contacto ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracion ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_usuarios ENABLE ROW LEVEL SECURITY;

-- Políticas para categorias
DROP POLICY IF EXISTS "Categorias: lectura pública" ON categorias;
CREATE POLICY "Categorias: lectura pública"
  ON categorias FOR SELECT
  USING (activo = true);

DROP POLICY IF EXISTS "Categorias: admin full access" ON categorias;
CREATE POLICY "Categorias: admin full access"
  ON categorias FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_usuarios WHERE id = auth.uid()
    )
  );

-- Políticas para productos
DROP POLICY IF EXISTS "Productos: lectura pública de activos" ON productos;
CREATE POLICY "Productos: lectura pública de activos"
  ON productos FOR SELECT
  USING (activo = true);

DROP POLICY IF EXISTS "Productos: admin full access" ON productos;
CREATE POLICY "Productos: admin full access"
  ON productos FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_usuarios WHERE id = auth.uid()
    )
  );

-- Políticas para mensajes_contacto
DROP POLICY IF EXISTS "Mensajes: inserción pública" ON mensajes_contacto;
CREATE POLICY "Mensajes: inserción pública"
  ON mensajes_contacto FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Mensajes: admin full access" ON mensajes_contacto;
CREATE POLICY "Mensajes: admin full access"
  ON mensajes_contacto FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_usuarios WHERE id = auth.uid()
    )
  );

-- Políticas para configuracion
DROP POLICY IF EXISTS "Configuración: lectura pública" ON configuracion;
CREATE POLICY "Configuración: lectura pública"
  ON configuracion FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Configuración: admin write" ON configuracion;
CREATE POLICY "Configuración: admin write"
  ON configuracion FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_usuarios WHERE id = auth.uid()
    )
  );

-- Políticas para admin_usuarios
DROP POLICY IF EXISTS "Admin usuarios: solo admins" ON admin_usuarios;
CREATE POLICY "Admin usuarios: solo admins"
  ON admin_usuarios FOR ALL
  USING (
    id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM admin_usuarios WHERE id = auth.uid()
    )
  );

-- ============================================
-- DATOS INICIALES (SEED)
-- ============================================

-- Categorías de ejemplo
INSERT INTO categorias (nombre, slug, descripcion, activo) VALUES
  ('Uniformes Médicos', 'uniformes-medicos', 'Uniformes profesionales para el sector salud', true),
  ('Uniformes Industriales', 'uniformes-industriales', 'Ropa de trabajo para industria pesada', true),
  ('Uniformes de Oficina', 'uniformes-oficina', 'Vestimenta profesional para ambientes corporativos', true)
ON CONFLICT (slug) DO NOTHING;

-- Configuración inicial
INSERT INTO configuracion (clave, valor, tipo, descripcion) VALUES
  ('site_name', 'BULTEX - Uniformes Industriales', 'text', 'Nombre del sitio'),
  ('whatsapp_number', '52XXXXXXXXXX', 'text', 'Número de WhatsApp'),
  ('email_contacto', 'contacto@bultex.com.mx', 'text', 'Email de contacto')
ON CONFLICT (clave) DO NOTHING;

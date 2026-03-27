SET client_encoding = 'UTF8';

-- =========================================
-- LIMPIEZA
-- =========================================

DROP TABLE IF EXISTS reservas CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;
DROP TABLE IF EXISTS materias CASCADE;
DROP TABLE IF EXISTS orientaciones CASCADE;
DROP TABLE IF EXISTS aulas CASCADE;
DROP TABLE IF EXISTS tipos_reserva CASCADE;
DROP TABLE IF EXISTS profesores CASCADE;

-- =========================================
-- USUARIOS
-- =========================================

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre_completo VARCHAR(150) NOT NULL,
    nombre_usuario VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(120),
    password VARCHAR(255),
    rol VARCHAR(20) NOT NULL CHECK (
        rol IN ('consulta', 'usuario', 'operador', 'administrador')
    ),
    activo BOOLEAN DEFAULT TRUE
);

-- =========================================
-- ORIENTACIONES
-- =========================================

CREATE TABLE orientaciones (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- =========================================
-- MATERIAS
-- =========================================

CREATE TABLE materias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    codigo VARCHAR(50),
    orientacion_id INTEGER,
    FOREIGN KEY (orientacion_id)
        REFERENCES orientaciones(id)
        ON DELETE SET NULL
);

-- =========================================
-- AULAS
-- =========================================

CREATE TABLE aulas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL
);

-- =========================================
-- PROFESORES
-- =========================================

CREATE TABLE profesores (
    id SERIAL PRIMARY KEY,
    nombre_completo VARCHAR(150) NOT NULL,
    email VARCHAR(120),
    telefono VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE
);

-- =========================================
-- TIPOS DE RESERVA
-- =========================================

CREATE TABLE tipos_reserva (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- =========================================
-- RESERVAS
-- =========================================

CREATE TABLE reservas (
    id SERIAL PRIMARY KEY,
    aula_id INTEGER NOT NULL,
    tipo_reserva_id INTEGER NOT NULL,
    profesor_id INTEGER,
    materia_id INTEGER,
    disertante VARCHAR(150),
    titulo VARCHAR(200) NOT NULL,
    fecha DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    observaciones TEXT,

    estado VARCHAR(20) NOT NULL DEFAULT 'pendiente'
        CHECK (estado IN ('pendiente', 'confirmada', 'rechazada')),

    usuario_creador_id INTEGER,

    FOREIGN KEY (aula_id) REFERENCES aulas(id),
    FOREIGN KEY (tipo_reserva_id) REFERENCES tipos_reserva(id),

    FOREIGN KEY (materia_id)
        REFERENCES materias(id)
        ON DELETE SET NULL,

    FOREIGN KEY (profesor_id)
        REFERENCES profesores(id)
        ON DELETE SET NULL,

    FOREIGN KEY (usuario_creador_id)
        REFERENCES usuarios(id)
        ON DELETE SET NULL,

    CHECK (hora_inicio < hora_fin),
    CHECK (
        profesor_id IS NOT NULL
        OR disertante IS NOT NULL
    )
);

-- =========================================
-- DATOS INICIALES
-- =========================================

-- ORIENTACIONES
INSERT INTO orientaciones (nombre) VALUES
('LICENCIATURA'),
('POSGRADO'),
('PROFESORADO'),
('COMUNICACION');

-- TIPOS DE RESERVA
INSERT INTO tipos_reserva (nombre) VALUES
('Clase'),
('Defensa de tesis'),
('Reunion'),
('Asamblea');

-- AULAS
INSERT INTO aulas (nombre) VALUES
('FCC1 (126)'),
('FCC2 LA-BICS (50)'),
('FCC3 (50)'),
('FCC4 (200)'),
('FCC6 (120)'),
('FCC7 (120)'),
('FCC8 (200)'),
('FCC9 (180)'),
('FCC11 (40)'),
('FCC13 (132)'),
('FCC14 (143)'),
('FCC15 (62)'),
('ARDIZZONE (13)'),
('HCD (8)'),
('GABI/ESTUDIO RADIO'),
('GABI/ESTUDIO TV'),
('RADIO REVES'),
('DE LA MEMORIA (EXD2)'),
('VIRTUAL');

-- =========================================
-- MATERIAS (LICENCIATURA)
-- =========================================

INSERT INTO materias (codigo, nombre, orientacion_id)
SELECT codigo, nombre, 1 FROM (VALUES
('42-00009','Taller: LENGUAJE I Y PRODUCCIÃ“N GRÃ�FICA'),
('42-00001','INTRODUCCIÃ“N A LA CARRERA DE COMUNICACIÃ“N SOCIAL'),
('42-00002','TÃ‰CNICAS DE ESTUDIO Y COMPRENSIÃ“N DE TEXTOS'),
('42-00003','HISTORIA SOCIAL CONTEMPORÃ�NEA'),
('42-00004','INTRODUCCIÃ“N A LA COMUNICACIÃ“N SOCIAL'),
('42-00005','TEORÃ�A DEL CONOCIMIENTO Y LÃ“GICA'),
('42-00006','ECONOMÃ�A Y COMUNICACIÃ“N'),
('42-00007','PSICOLOGÃ�A Y COMUNICACIÃ“N'),
('42-00008','TEORÃ�AS SOCIOLÃ“GICAS I'),
('42-00016','Taller: LENGUAJE II Y PRODUCCIÃ“N RADIOFÃ“NICA'),
('42-00010','PSICOLOGÃ�A SOCIAL'),
('42-00011','TEORÃ�AS SOCIOLÃ“GICAS II'),
('42-00012','Taller: INFORMÃ�TICA BÃ�SICA APLICADA'),
('42-00013','LINGÃœÃ�STICA'),
('42-00014','TEORÃ�AS DE LA COMUNICACIÃ“N I'),
('42-00015','HISTORIA ARGENTINA CONTEMPORÃ�NEA'),
('42-00023','LENGUAJE III Y PRODUCCIÃ“N AUDIOVISUAL'),
('42-00017','TEORÃ�AS DE LA COMUNICACIÃ“N II'),
('42-00018','ANTROPOLOGÃ�A SOCIOCULTURAL'),
('42-00019','MOVIMIENTOS ESTÃ‰TICOS Y CULTURA ARGENTINA'),
('42-00020','SEMIÃ“TICA'),
('42-00021','POLÃ�TICA Y COMUNICACIÃ“N'),
('42-00022','Taller: METODOLOGÃ�A DE LA INVESTIGACIÃ“N APLICADA'),
('42-00025','Examen de Idioma: InglÃ©s'),
('42-00330','PLANIFICACIÃ“N Y EVALUACIÃ“N DE PROYECTOS DE CIENCIAS SOCIALES'),
('42-00427','Taller: MEDIOS DE COMUNICACIÃ“N INSTITUCIONAL'),
('42-00428','COMUNICACIÃ“N INSTITUCIONAL'),
('42-00529','PRODUCCIÃ“N GRÃ�FICA'),
('42-00628','PRODUCCIÃ“N RADIOFÃ“NICA'),
('42-00725','NARRACIÃ“N TELEVISIVA I'),
('42-00727','PRODUCCIÃ“N TELEVISIVA I'),
('42-00730','POLÃ�TICAS DE PROGRAMACIÃ“N EN T.V.'),
('42-00328','ESTADÃ�STICA APLICADA'),
('42-00425','ANÃ�LISIS INSTITUCIONAL I'),
('42-00429','Seminario: SECTORES INSTITUCIONALES'),
('42-00526','REDACCIÃ“N PERIODÃ�STICA I'),
('42-00527','Taller: COMUNICACIÃ“N VISUAL'),
('42-00626','Taller: EXPRESIÃ“N ORAL Y LOCUCIÃ“N'),
('42-00627','Taller: SONIDO Y MUSICALIZACIÃ“N'),
('42-00726','CONDUCCIÃ“N PERIODÃ�STICA EN T.V.'),
('42-00329','Seminario: PROBLEMAS DE LA SOCIEDAD CONTEMPORÃ�NEA'),
('42-00426','ANÃ�LISIS INSTITUCIONAL II'),
('42-00432','RELACIONES PÃšBLICAS'),
('42-00531','REDACCIÃ“N PERIODÃ�STICA II'),
('42-00532','Taller: FOTOGRAFÃ�A PERIODÃ�STICA'),
('42-00337','Seminario: TRABAJO FINAL (INVESTIGACIÃ“N)')
) AS t(codigo, nombre);

-- =========================================
-- ADMIN
-- =========================================

INSERT INTO usuarios (
    nombre_completo,
    nombre_usuario,
    email,
    password,
    rol
) VALUES (
    'Administrador',
    'admin',
    'admin@local',
    'admin123',
    'administrador'
);

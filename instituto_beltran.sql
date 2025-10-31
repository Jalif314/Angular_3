-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 14-10-2025 a las 02:23:43
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `instituto_beltran`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `asignaciones`
--

CREATE TABLE `asignaciones` (
  `id` int(11) NOT NULL,
  `profesor_id` int(11) NOT NULL,
  `materia_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `asignaciones`
--

INSERT INTO `asignaciones` (`id`, `profesor_id`, `materia_id`) VALUES
(17, 4, 72),
(22, 4, 77),
(27, 4, 82),
(18, 5, 73),
(23, 5, 78),
(28, 5, 83),
(19, 6, 74),
(24, 6, 79),
(29, 6, 84),
(20, 7, 75),
(25, 7, 80),
(30, 7, 85),
(21, 8, 76),
(26, 8, 81),
(31, 8, 86);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `carreras`
--

CREATE TABLE `carreras` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `duracion_anios` int(11) DEFAULT 3
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `carreras`
--

INSERT INTO `carreras` (`id`, `nombre`, `descripcion`, `duracion_anios`) VALUES
(1, 'Técnico en Programación', 'Formación en desarrollo de software', 3),
(2, 'Técnico en Electrónica', 'Formación en circuitos y sistemas electrónicos', 3),
(3, 'Técnico Superior en Programación', 'Formación integral en desarrollo de software, bases de datos y arquitectura de sistemas.', 3),
(4, 'Técnico Superior en Electrónica Industrial', 'Especialización en circuitos, automatización, robótica y mantenimiento industrial.', 3),
(5, 'Técnico Superior en Administración de Empresas', 'Gestión empresarial, contabilidad, marketing y recursos humanos.', 3),
(6, 'Técnico Superior en Diseño Gráfico Digital', 'Diseño web, publicidad, ilustración vectorial y edición de video.', 3),
(7, 'Técnico Superior en Redes y Telecomunicaciones', 'Instalación, configuración y administración de redes locales y WAN.', 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `inscripciones`
--

CREATE TABLE `inscripciones` (
  `id` int(11) NOT NULL,
  `alumno_id` int(11) NOT NULL,
  `materia_id` int(11) NOT NULL,
  `fecha_inscripcion` date DEFAULT curdate(),
  `estado` enum('activo','cancelado','finalizado') DEFAULT 'activo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `inscripciones`
--

INSERT INTO `inscripciones` (`id`, `alumno_id`, `materia_id`, `fecha_inscripcion`, `estado`) VALUES
(51, 9, 72, '2025-10-13', 'activo'),
(52, 10, 73, '2025-10-13', 'activo'),
(53, 11, 74, '2025-10-13', 'activo'),
(54, 12, 75, '2025-10-13', 'activo'),
(55, 13, 76, '2025-10-13', 'activo'),
(56, 9, 77, '2025-10-13', 'activo'),
(57, 10, 78, '2025-10-13', 'activo'),
(58, 11, 79, '2025-10-13', 'activo'),
(59, 12, 80, '2025-10-13', 'activo'),
(60, 13, 81, '2025-10-13', 'activo'),
(61, 9, 82, '2025-10-13', 'activo'),
(62, 10, 83, '2025-10-13', 'activo'),
(63, 11, 84, '2025-10-13', 'activo'),
(64, 12, 85, '2025-10-13', 'activo'),
(65, 13, 86, '2025-10-13', 'activo');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `materias`
--

CREATE TABLE `materias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `carrera_id` int(11) NOT NULL,
  `turno_id` int(11) NOT NULL,
  `año` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `materias`
--

INSERT INTO `materias` (`id`, `nombre`, `carrera_id`, `turno_id`, `año`) VALUES
(72, 'Bases de Datos', 1, 1, 2),
(76, 'Desarrollo Web Avanzado', 1, 1, 2),
(74, 'Ingeniería de Software', 1, 1, 3),
(70, 'Programación I', 1, 1, 1),
(80, 'Proyecto Final de Programación', 1, 1, 3),
(78, 'Seguridad Informática', 1, 1, 3),
(73, 'Bases de Datos', 1, 2, 2),
(77, 'Desarrollo Web Avanzado', 1, 2, 2),
(75, 'Ingeniería de Software', 1, 2, 3),
(71, 'Programación I', 1, 2, 1),
(79, 'Seguridad Informática', 1, 2, 3),
(83, 'Control Automático', 2, 1, 3),
(85, 'Proyecto Final de Electrónica', 2, 1, 3),
(81, 'Sistemas Embebidos', 2, 1, 2),
(84, 'Control Automático', 2, 2, 3),
(82, 'Sistemas Embebidos', 2, 2, 2),
(88, 'Emprendimiento', 3, 1, 3),
(86, 'Finanzas Corporativas', 3, 1, 2),
(90, 'Proyecto Final de Administración', 3, 1, 3),
(89, 'Emprendimiento', 3, 2, 3),
(87, 'Finanzas Corporativas', 3, 2, 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `turnos`
--

CREATE TABLE `turnos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `turnos`
--

INSERT INTO `turnos` (`id`, `nombre`) VALUES
(1, 'mañana'),
(3, 'noche'),
(2, 'tarde');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `dni` varchar(20) DEFAULT NULL,
  `rol` enum('admin','profesor','alumno','terceros','qr') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `dni`, `rol`, `created_at`) VALUES
(1, 'María Fernández', 'maria.f@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '20123456', 'admin', '2025-10-13 23:44:19'),
(2, 'Carlos Gómez', 'carlos.g@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '20654321', 'admin', '2025-10-13 23:44:19'),
(3, 'Laura Martínez', 'laura.m@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '20987654', 'admin', '2025-10-13 23:44:19'),
(4, 'Prof. Roberto Sánchez', 'roberto.s@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '21000001', 'profesor', '2025-10-13 23:44:19'),
(5, 'Prof. Ana López', 'ana.l@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '21000002', 'profesor', '2025-10-13 23:44:19'),
(6, 'Prof. Miguel Torres', 'miguel.t@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '21000003', 'profesor', '2025-10-13 23:44:19'),
(7, 'Prof. Sofía Díaz', 'sofia.d@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '21000004', 'profesor', '2025-10-13 23:44:19'),
(8, 'Prof. Javier Ruiz', 'javier.r@instituto.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '21000005', 'profesor', '2025-10-13 23:44:19'),
(9, 'Lucas Pérez', 'lucas.p@alumno.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '22000001', 'alumno', '2025-10-13 23:44:19'),
(10, 'Valentina García', 'valentina.g@alumno.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '22000002', 'alumno', '2025-10-13 23:44:19'),
(11, 'Mateo Rodríguez', 'mateo.r@alumno.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '22000003', 'alumno', '2025-10-13 23:44:19'),
(12, 'Isabella Martínez', 'isabella.m@alumno.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '22000004', 'alumno', '2025-10-13 23:44:19'),
(13, 'Benjamín López', 'benjamin.l@alumno.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '22000005', 'alumno', '2025-10-13 23:44:19'),
(14, 'Ana María Silva', 'ana.s@terceros.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '23000001', 'terceros', '2025-10-13 23:44:19'),
(15, 'Pedro González', 'pedro.g@terceros.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '23000002', 'terceros', '2025-10-13 23:44:19'),
(16, 'Clara Fernández', 'clara.f@terceros.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '23000003', 'terceros', '2025-10-13 23:44:19'),
(17, 'Ricardo Morales', 'ricardo.m@terceros.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '23000004', 'terceros', '2025-10-13 23:44:19'),
(18, 'Elena Castro', 'elena.c@terceros.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '23000005', 'terceros', '2025-10-13 23:44:19'),
(19, 'QR Visitante 1', 'qr1@visitante.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '24000001', 'qr', '2025-10-13 23:44:19'),
(20, 'QR Visitante 2', 'qr2@visitante.com', '$2a$10$C7f3xN4X6aQ8W9Y1Z2b3cOuJkLmNoPqRsTuVwXyZ0123456789', '24000002', 'qr', '2025-10-13 23:44:19');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `asignaciones`
--
ALTER TABLE `asignaciones`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `profesor_id` (`profesor_id`,`materia_id`),
  ADD KEY `materia_id` (`materia_id`);

--
-- Indices de la tabla `carreras`
--
ALTER TABLE `carreras`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `inscripciones`
--
ALTER TABLE `inscripciones`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `alumno_id` (`alumno_id`,`materia_id`),
  ADD KEY `materia_id` (`materia_id`);

--
-- Indices de la tabla `materias`
--
ALTER TABLE `materias`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `carrera_id` (`carrera_id`,`turno_id`,`nombre`,`año`),
  ADD KEY `turno_id` (`turno_id`);

--
-- Indices de la tabla `turnos`
--
ALTER TABLE `turnos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `asignaciones`
--
ALTER TABLE `asignaciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT de la tabla `carreras`
--
ALTER TABLE `carreras`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `inscripciones`
--
ALTER TABLE `inscripciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;

--
-- AUTO_INCREMENT de la tabla `materias`
--
ALTER TABLE `materias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=91;

--
-- AUTO_INCREMENT de la tabla `turnos`
--
ALTER TABLE `turnos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `asignaciones`
--
ALTER TABLE `asignaciones`
  ADD CONSTRAINT `asignaciones_ibfk_1` FOREIGN KEY (`profesor_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `asignaciones_ibfk_2` FOREIGN KEY (`materia_id`) REFERENCES `materias` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `inscripciones`
--
ALTER TABLE `inscripciones`
  ADD CONSTRAINT `inscripciones_ibfk_1` FOREIGN KEY (`alumno_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `inscripciones_ibfk_2` FOREIGN KEY (`materia_id`) REFERENCES `materias` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `materias`
--
ALTER TABLE `materias`
  ADD CONSTRAINT `materias_ibfk_1` FOREIGN KEY (`carrera_id`) REFERENCES `carreras` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `materias_ibfk_2` FOREIGN KEY (`turno_id`) REFERENCES `turnos` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 29, 2026 at 02:31 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_prosegur`
--

-- --------------------------------------------------------

--
-- Table structure for table `camiones`
--

CREATE TABLE `camiones` (
  `nombre` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `camiones`
--

INSERT INTO `camiones` (`nombre`) VALUES
('FNF2982BF29F'),
('CN29CN22CNO'),
('B2BC729B2CO');

-- --------------------------------------------------------

--
-- Table structure for table `fichastecnicas`
--

CREATE TABLE `fichastecnicas` (
  `id` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `numerodeub` text NOT NULL,
  `patente` text NOT NULL,
  `año` text NOT NULL,
  `numerodechasis` text NOT NULL,
  `marca` text NOT NULL,
  `modelodecamion` text NOT NULL,
  `numerodemotor` text NOT NULL,
  `frenos` text DEFAULT NULL,
  `embrague` text DEFAULT NULL,
  `trendelantero` text DEFAULT NULL,
  `servicio` text DEFAULT NULL,
  `inyeccion` text DEFAULT NULL,
  `chapaypintura` text DEFAULT NULL,
  `aireacondicionado` text DEFAULT NULL,
  `gomeria` text DEFAULT NULL,
  `extra` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `fichastecnicas`
--

INSERT INTO `fichastecnicas` (`id`, `fecha`, `numerodeub`, `patente`, `año`, `numerodechasis`, `marca`, `modelodecamion`, `numerodemotor`, `frenos`, `embrague`, `trendelantero`, `servicio`, `inyeccion`, `chapaypintura`, `aireacondicionado`, `gomeria`, `extra`) VALUES
(1, '2026-07-02', 'B2BC729B2CO', '', '0', '', '', '', '', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` text NOT NULL,
  `contraseña` text NOT NULL,
  `rol` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `contraseña`, `rol`) VALUES
(1, 'eze', '1234', 'user');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `fichastecnicas`
--
ALTER TABLE `fichastecnicas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `usuarios`
--
ALTER TABLE `usuarios`
  ADD UNIQUE KEY `id` (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `fichastecnicas`
--
ALTER TABLE `fichastecnicas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

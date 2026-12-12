'use strict';
// Datos ficticios de demostración; no se obtienen de los servidores de Fandom.
const POSTS = [
['re-guide','Resident Evil: guía de exploración','Videojuegos','Guía','2026-11-20','Umbrella Archives','Consejos para explorar escenarios, administrar recursos y descubrir secretos.','RE'],
['ss-gold','Saint Seiya: Caballeros Dorados','Anime','Artículo','2026-10-16','Santuario','Un recorrido por las doce casas y sus guardianes.','♌'],
['scifi','Cine de ciencia ficción: mundos futuros','Películas','Blog','2026-09-05','Cineverso','Recomendaciones de historias sobre tecnología, espacio y futuro.','✦'],
['halo','Halo: universo y facciones','Videojuegos','Artículo','2026-08-12','Archivo Halo','Introducción a las facciones y escenarios de la saga.','H'],
['avatar','Avatar: explorando los cuatro elementos','Series','Guía','2026-06-18','Mundo Avatar','Una guía introductoria a los elementos y sus culturas.','◈'],
['onepiece','One Piece: rutas del Grand Line','Anime','Blog','2025-12-09','Grand Line','Una selección de lugares y momentos para conversar en comunidad.','☸'],
['lotr','El Señor de los Anillos: Tierra Media','Películas','Artículo','2025-07-11','Tierra Media','Un recorrido por los pueblos y paisajes de la adaptación cinematográfica.','◎'],
['re-history','Resident Evil: historia de la saga','Videojuegos','Blog','2024-02-18','Umbrella Archives','Una retrospectiva de las primeras entregas y su evolución narrativa.','RE'],
['ss-myth','Saint Seiya: mitología y constelaciones','Anime','Blog','2024-01-08','Santuario','Relaciones entre las constelaciones y el imaginario de la serie.','✶'],
['starwars','Star Wars: guía de la galaxia','Películas','Guía','2023-09-22','Archivo galáctico','Una introducción a los mundos de la saga para nuevos seguidores.','✷'],
['arcane','Arcane: ciudades y personajes','Series','Artículo','2023-05-19','Piltover y Zaun','Presentación de las ciudades y personajes principales.','A'],
['zelda','Zelda: recuerdos de Hyrule','Videojuegos','Blog','2022-11-03','Hyrule','Una publicación histórica sobre la exploración en la saga.','△']
].map(([id,title,category,type,date,community,summary,symbol])=>({id,title,category,type,date,community,summary,symbol}));

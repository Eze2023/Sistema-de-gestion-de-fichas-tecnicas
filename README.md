# Sistema-de-gestion-de-fichas-tecnicas
pagina real interna de una empresa funcional

RESUMEN:
- Se desarrollo una página web para gestionar las fichas tecnicas de los camiones de la empresa para facilitar el trabajo en el area de mecanica y que los datos sean mas claros y accesibles, la misma estará hosteada en la empresa y solo los usuarios dentro de la misma red tendrán acceso mediante un codigo qr que estara asociado a determinado camion


CONTENIDO:
carpeta backend(logica)
carpeta frontend(visual)
carpeta CodigosQR(imagenes qr)
archivo db_prosegur.sql(base de datos)
README.txt(instrucciones)


QRs:
la idea es que haya una planilla con todos los codigos de identificador de camion en donde cada codigo de camion hace referencia a un qr ya impreso
Ejemplo:
B4F3BV893NS ---> QR1,  
F2MF20493FN ---> QR2,
NEF9C34F23A ---> QR3


FUNCIONAMIENTO:
 - Persona1 escanea el codigo qr(usando la camara de su celular) del camion al que quiere ver su ficha tecnica ---> el qr redirige al usuario a la pagina para que inicie sesion y verifique sus datos, para que solo ciertas personas tengan acceso al mismo ---> si los datos son correctos el usuario tendra la posibilidad de ver la ficha tecnica del camion en cualquier fecha que desee
(esto siempre y cuando el usuario sea USER)
- Si el usuario es ADMIN esto quiere decir que no solo tiene permisos para ver las fichas tecnicas, sino que puede editarlas y guardarlas para que los usuarios USER las vean


BASE DE DATOS(usuarios): 
Los usuarios serán creados de manera manual(base de datos) e individualmente para cada persona en la tabla USUARIOS de la base de datos, creándose(nombre, contraseña y rol) para poder entrar al sistema 

- Hay 2 tipos de usuarios que pueden acceder:
ADMIN: tendrá acceso a ver, cargar y editar los diferentes tipos de datos	
USER: tendrá acceso solo a ver los datos


BASE DE DATOS(camiones):
Se deben cargar manualmente(base de datos) los nombres de cada uno de los camiones que apareceran en el sistema y tendran ficha tecnica


BASE DE DATOS(fichastecnicas):
Aca el usuario ADMIN es el que carga/completa las fichas tecnicas de los camiones dentro de la pagina

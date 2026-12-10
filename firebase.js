// The Hause Pizza · conexión con Firebase (estos datos no son secretos; la seguridad está en firestore.rules)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBt7bH8CcIZcevHIYuJUoXlT_-xDdfejNA", // verifica I/l contra la consola
  authDomain: "thehausepizza-carta-7726a.firebaseapp.com",
  projectId: "thehausepizza-carta-7726a",
  storageBucket: "thehausepizza-carta-7726a.firebasestorage.app",
  messagingSenderId: "405596154664",
  appId: "1:405596154664:web:3bd513071bcd99ec5cfe1d"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const WHATSAPP = "573204184369";

export { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export { collection, onSnapshot, doc, setDoc, deleteDoc, writeBatch, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Carta inicial: se muestra si Firestore está vacío y sirve para cargarla desde el panel.
const C = [["hamburguesas","Hamburguesas",0],["perros","Perros",0],["pizza","Pizza",1],["lasana","Lasaña",1]];
const P = [
["hamburguesas","Clásica",18900,"Carne de res, queso, lechuga, tomate y salsa de la casa."],
["hamburguesas","Criolla",20900,"Carne de res, queso, tocineta, huevo frito y salsa de piña."],
["hamburguesas","Doble carne",24500,"Dos carnes, doble queso y cebolla caramelizada."],
["hamburguesas","De pollo crocante",19500,"Pechuga apanada, queso, lechuga y mayonesa de ajo."],
["perros","Perro sencillo",12900,"Salchicha, queso, papa criolla triturada y salsas."],
["perros","Perro especial",15900,"Salchicha, queso fundido, tocineta y salsa rosada."],
["perros","Perro ranchero",17500,"Salchicha, maíz tierno, pollo desmechado y queso."],
["pizza","Margarita personal",16900,"Salsa de tomate, mozzarella y albahaca."],
["pizza","Pepperoni mediana",32900,"Mozzarella y pepperoni sobre salsa de tomate."],
["pizza","Hawaiana mediana",34900,"Jamón, piña y mozzarella."],
["pizza","Mixta familiar",54900,"Jamón, pollo, champiñones y pepperoni. Para compartir."],
["lasana","Lasaña de carne",19900,"Carne molida, salsa boloñesa, bechamel y queso gratinado."],
["lasana","Lasaña de pollo",19900,"Pollo con champiñones, bechamel y queso gratinado."],
["lasana","Lasaña mixta",21900,"Carne y pollo con doble capa de queso."]
];
export const INICIAL = {
  categorias: C.map(([id,nombre,p],i)=>({id,nombre,orden:i,activa:true,pedirAgotado:!!p})),
  productos: P.map(([categoria,nombre,precio,descripcion],i)=>({id:"p"+(i+1),categoria,nombre,precio,descripcion,foto:"",activo:true,agotado:false,orden:i}))
};

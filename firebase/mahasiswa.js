// firebase/mahasiswa.js
import { collection, getDocs, addDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "./firebaseconfig";

const colRef = collection(db, "mahasiswa");

export const getMahasiswa = async () => {
  try {
    const snapshot = await getDocs(colRef);
    const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    return { success: true, data };
  } catch (e) {
    return { success: false, message: e.message };
  }
};

export const addMahasiswa = async (nama, nim, prodi) => {
  try {
    const res = await addDoc(colRef, {
      nama,
      nim,
      prodi,
    });
    return { success: true, id: res.id };
  } catch (e) {
    return { success: false, message: e.message };
  }
};

export const updateMahasiswa = async (id, payload) => {
  try {
    const ref = doc(db, "mahasiswa", id);
    await updateDoc(ref, payload);
    return { success: true };
  } catch (e) {
    return { success: false, message: e.message };
  }
};

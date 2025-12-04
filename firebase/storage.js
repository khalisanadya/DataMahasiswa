// firebase/storage.js
import { MMKV } from "react-native-mmkv";

export const storage = new MMKV();

export const saveSession = (user) => {
  storage.set("user", JSON.stringify(user));
};

export const getSession = () => {
  const data = storage.getString("user");
  return data ? JSON.parse(data) : null;
};

export const clearSession = () => {
  storage.delete("user");
};

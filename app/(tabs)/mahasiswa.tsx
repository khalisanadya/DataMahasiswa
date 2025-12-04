// app/(tabs)/mahasiswa.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
} from "react-native";
import {
  getMahasiswa,
  addMahasiswa,
  updateMahasiswa,
} from "../../firebase/mahasiswa";
import { Ionicons } from "@expo/vector-icons";

type MahasiswaType = {
  id: string;
  nama?: string;
  nim?: string;
  prodi?: string;
};

export default function Mahasiswa() {
  const [data, setData] = useState<MahasiswaType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // state modal tambah/edit
  const [modalVisible, setModalVisible] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editingId, setEditingId] = useState<string | null>(null);

  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [prodi, setProdi] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const res = await getMahasiswa();

    if (res.success) {
      setData(res.data as MahasiswaType[]);
      setError(null);
    } else {
      setError(res.message || "Gagal mengambil data");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setMode("add");
    setEditingId(null);
    setNama("");
    setNim("");
    setProdi("");
    setFormError(null);
    setModalVisible(true);
  };

  const openEditModal = (m: MahasiswaType) => {
    setMode("edit");
    setEditingId(m.id);
    setNama(m.nama || "");
    setNim(m.nim || "");
    setProdi(m.prodi || "");
    setFormError(null);
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!nama || !nim || !prodi) {
      setFormError("Semua field wajib diisi.");
      return;
    }

    try {
      setSaving(true);
      setFormError(null);

      if (mode === "add") {
        const res = await addMahasiswa(nama, nim, prodi);
        if (!res.success) {
          setFormError(res.message || "Gagal menambah mahasiswa");
        }
      } else if (mode === "edit" && editingId) {
        const res = await updateMahasiswa(editingId, { nama, nim, prodi });
        if (!res.success) {
          setFormError(res.message || "Gagal mengupdate mahasiswa");
        }
      }

      setSaving(false);
      setModalVisible(false);
      await loadData(); // refresh list
    } catch (e: any) {
      setSaving(false);
      setFormError(e.message || "Terjadi kesalahan");
    }
  };

  const getInitial = (name?: string) => {
    if (!name) return "?";
    return name.trim().charAt(0).toUpperCase();
  };

  // === STATE LOADING ===
  if (loading) {
    return (
      <View style={styles.root}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.titleRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="school" size={18} color="#2563EB" />
              </View>
              <View>
                <Text style={styles.title}>Data Mahasiswa</Text>
              </View>
            </View>
          </View>

          <View style={styles.centerContent}>
            <ActivityIndicator color="#2563EB" />
            <Text style={styles.loadingText}>Memuat data mahasiswa...</Text>
          </View>
        </View>
      </View>
    );
  }

  // === STATE ERROR ===
  if (error) {
    return (
      <View style={styles.root}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.titleRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="warning" size={18} color="#F97316" />
              </View>
              <View>
                <Text style={styles.title}>Data Mahasiswa</Text>
              </View>
            </View>
          </View>

          <View style={styles.centerContent}>
            <Text style={styles.errorTitle}>Terjadi kesalahan</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        </View>
      </View>
    );
  }

  // === STATE BERHASIL ===
  return (
    <View style={styles.root}>
      <View style={styles.card}>
        {/* Header dalam card */}
        <View style={styles.headerRow}>
          <View style={styles.titleRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="school" size={18} color="#2563EB" />
            </View>
            <View>
              <Text style={styles.title}>Data Mahasiswa</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.countBadge}>
              <Ionicons name="people" size={12} color="#2563EB" />
              <Text style={styles.countText}>{data.length}</Text>
            </View>
          </View>
        </View>

        {/* List + tombol Tambah di BAWAH */}
        <ScrollView
          style={styles.list}
          contentContainerStyle={[
            data.length === 0 ? styles.emptyContainer : undefined,
            { paddingBottom: 24 },
          ]}
        >
          {data.length === 0 ? (
            <>
              <Text style={styles.emptyText}>Belum ada data mahasiswa.</Text>

              <View style={styles.addFooterWrapper}>
                <TouchableOpacity
                  style={styles.addFooterButton}
                  onPress={openAddModal}
                >
                  <Ionicons name="add" size={18} color="#FFFFFF" />
                  <Text style={styles.addFooterButtonText}>
                    Tambah Mahasiswa
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              {data.map((mhs) => (
                <View key={mhs.id} style={styles.item}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{getInitial(mhs.nama)}</Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemLabel}>
                      Nama:
                      <Text style={styles.itemValue}> {mhs.nama || "-"}</Text>
                    </Text>

                    <Text style={styles.itemLabel}>
                      NIM:
                      <Text style={styles.itemValue}> {mhs.nim || "-"}</Text>
                    </Text>

                    <View style={styles.prodiRow}>
                      <Text style={styles.itemLabel}>Program Studi:</Text>
                      <View style={styles.prodiPill}>
                        <Ionicons
                          name="book"
                          size={12}
                          color="#1D4ED8"
                          style={{ marginRight: 4 }}
                        />
                        <Text style={styles.prodiText}>
                          {mhs.prodi || "-"}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => openEditModal(mhs)}
                  >
                    <Ionicons
                      name="create-outline"
                      size={14}
                      color="#2563EB"
                      style={{ marginRight: 4 }}
                    />
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                </View>
              ))}

              {/* FOOTER BUTTON DI PALING BAWAH LIST */}
              <View style={styles.addFooterWrapper}>
                <TouchableOpacity
                  style={styles.addFooterButton}
                  onPress={openAddModal}
                >
                  <Ionicons name="add" size={18} color="#FFFFFF" />
                  <Text style={styles.addFooterButtonText}>
                    Tambah Mahasiswa
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>
      </View>

      {/* MODAL TAMBAH / EDIT */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeaderRow}>
              <View style={styles.modalTitleRow}>
                <Ionicons
                  name={mode === "add" ? "person-add" : "create"}
                  size={18}
                  color="#2563EB"
                  style={{ marginRight: 6 }}
                />
                <Text style={styles.modalTitle}>
                  {mode === "add" ? "Tambah Mahasiswa" : "Edit Mahasiswa"}
                </Text>
              </View>

              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={20} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalLabel}>Nama</Text>
            <TextInput
              value={nama}
              onChangeText={setNama}
              placeholder="Nama lengkap"
              placeholderTextColor="#9CA3AF"
              style={styles.modalInput}
            />

            <Text style={styles.modalLabel}>NIM</Text>
            <TextInput
              value={nim}
              onChangeText={setNim}
              placeholder="NIM"
              placeholderTextColor="#9CA3AF"
              style={styles.modalInput}
            />

            <Text style={styles.modalLabel}>Program Studi</Text>
            <TextInput
              value={prodi}
              onChangeText={setProdi}
              placeholder="Contoh: Informatika"
              placeholderTextColor="#9CA3AF"
              style={styles.modalInput}
            />

            {formError && (
              <Text style={styles.modalError}>{formError}</Text>
            )}

            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
                disabled={saving}
              >
                <Text style={styles.saveButtonText}>
                  {saving
                    ? "Menyimpan..."
                    : mode === "add"
                    ? "Tambah"
                    : "Simpan"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 12,
    paddingTop: 24,
    paddingBottom: 16,
    justifyContent: "flex-start",
  },
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    alignSelf: "stretch",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  countBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#EFF6FF",
  },
  countText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "600",
    color: "#2563EB",
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 8,
    fontSize: 13,
    color: "#4B5563",
    fontWeight: "500",
  },
  errorTitle: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },
  errorText: {
    color: "#4B5563",
    fontSize: 13,
    textAlign: "center",
  },
  list: {
    marginTop: 8,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  emptyText: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1D4ED8",
  },
  itemLabel: {
    fontSize: 14,
    color: "#4B5563",
    marginTop: 2,
  },
  itemValue: {
    fontWeight: "600",
    color: "#111827",
  },
  prodiRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  prodiPill: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: "#DBEAFE",
  },
  prodiText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1D4ED8",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#2563EB",
  },
  editButtonText: {
    fontSize: 12,
    color: "#2563EB",
    fontWeight: "600",
  },

  // FOOTER ADD BUTTON
  addFooterWrapper: {
    marginTop: 16,
  },
  addFooterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  addFooterButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },

  // MODAL
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: "white",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  modalHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  modalTitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
    marginTop: 8,
    marginBottom: 4,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#F9FAFB",
  },
  modalError: {
    marginTop: 8,
    fontSize: 12,
    color: "#DC2626",
  },
  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 16,
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    marginRight: 8,
  },
  cancelButtonText: {
    fontSize: 13,
    color: "#4B5563",
  },
  saveButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#2563EB",
  },
  saveButtonText: {
    fontSize: 13,
    color: "white",
    fontWeight: "600",
  },
});
 
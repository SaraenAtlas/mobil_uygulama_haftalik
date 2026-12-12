// Uygulama 2 — Envanter Filtreleme ve İstatistik
import { StyleSheet, Text, View } from 'react-native';

// Adım 1 — Envanteri tanımla
const envanter = [
    { ad: "Kılıç", tur: "silah", deger: 150, nadir: true },
    { ad: "Kalkan", tur: "zirh", deger: 90, nadir: false },
    { ad: "İksir", tur: "sarf", deger: 20, nadir: false },
    { ad: "Asa", tur: "silah", deger: 300, nadir: true },
];

// Adım 2 — Sadece silahları filtrele
const silahlar = envanter.filter((e) => e.tur === "silah");

// Adım 3 — Nadir eşyaların adlarını çıkar (filter + map zinciri)
const nadirAdlar = envanter.filter((e) => e.nadir).map((e) => e.ad);

// Adım 4 — Toplam envanter değerini hesapla (reduce)
const toplamDeger = envanter.reduce((toplam, e) => toplam + e.deger, 0);

// Geliştirme — Değeri 100'den büyük eşyalar
const degerliler = envanter.filter((e) => e.deger > 100);

export default function Envanter() {
    return (
        <View style={styles.container}>
            <Text style={styles.baslik}>Envanter</Text>

            <Text style={styles.altBaslik}>Silahlar</Text>
            {silahlar.map((e) => (
                <Text key={e.ad} style={styles.satir}>{e.ad}</Text>
            ))}

            <Text style={styles.altBaslik}>Nadir eşyalar</Text>
            {nadirAdlar.map((ad) => (
                <Text key={ad} style={styles.satir}>{ad}</Text>
            ))}

            <Text style={styles.altBaslik}>Değeri 100'den büyük</Text>
            {degerliler.map((e) => (
                <Text key={e.ad} style={styles.satir}>{`${e.ad} (${e.deger})`}</Text>
            ))}

            <Text style={styles.toplam}>{`Toplam değer: ${toplamDeger}`}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 48, justifyContent: 'center' },
    baslik: { fontSize: 28, fontWeight: 'bold' },
    altBaslik: { fontSize: 20, fontWeight: 'bold', marginTop: 20, marginBottom: 6 },
    satir: { fontSize: 18, marginBottom: 4 },
    toplam: { fontSize: 22, fontWeight: 'bold', marginTop: 24 },
});
import { StyleSheet, Text, View } from 'react-native';

// Eşya kartı: eşyanın adını ve değerini alır
function EsyaKartlari({ ad, deger }) {
    return (
        <View style={styles.kart}>
            <Text style={styles.ad}>{ad}</Text>
            <Text>Değer: {deger} altın</Text>
        </View>
    );
}

export default function EsyaKartlari() {
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}>Envanter</Text>
            <EsyaKartlari ad="Kılıç" deger={150} />
            <EsyaKartlari ad="Kalkan" deger={90} />
            <EsyaKartlari ad="Asa" deger={300} />
        </View>
    );
}

const styles = StyleSheet.create({
    ekran: { flex: 1, padding: 24, marginTop: 60 },
    baslik: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
    kart: { backgroundColor: '#fff4e5', padding: 16, borderRadius: 10, marginBottom: 10 },
    ad: { fontSize: 18, fontWeight: 'bold' },
});
import { FlatList, Text } from 'react-native';

// 1000 elemanlı deneme verisi
const oyuncular = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    isim: `Oyuncu ${i + 1}`,
}));

// Satır kendi bileşeninde
function OyuncuSatiri({ sira, isim }) {
    return <Text style={{ padding: 16, fontSize: 18 }}>{sira}. {isim}</Text>;
}

export default function FlatListTemel() {
    return (
        <FlatList
            style={{ marginTop: 60 }}
            data={oyuncular}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item, index }) => (
                <OyuncuSatiri sira={index + 1} isim={item.isim} />
            )}
        />
    );
}
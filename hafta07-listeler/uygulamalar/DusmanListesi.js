import { FlatList, Text, View } from 'react-native';

const dusmanlar = [
    { id: 1, ad: 'Goblin' },
    { id: 2, ad: 'İskelet Savaşçı' },
    { id: 3, ad: 'Kara Büyücü' },
    { id: 4, ad: 'Ejderha' },
];

export default function DusmanListesi() {
    return (
        <FlatList
            style={{ marginTop: 60, paddingHorizontal: 16 }}
            data={dusmanlar}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <Text style={{ padding: 14 }}>{item.ad}</Text>}
            ListHeaderComponent={<Text style={{ fontSize: 24, fontWeight: 'bold' }}>Düşmanlar</Text>}
            ListEmptyComponent={<Text>Bu bölümde düşman yok.</Text>}
            ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#ddd' }} />}
        />
    );
}
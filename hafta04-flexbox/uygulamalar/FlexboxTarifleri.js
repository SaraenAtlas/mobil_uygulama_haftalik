import { Text, View } from 'react-native';

export default function FlexboxTarifleri() {
    return (
        // Tarif 1 — içeriği ekranın tam ortasına koymak
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
            <Text style={{ fontSize: 20, marginBottom: 24 }}>Tam ortadayım</Text>

            {/* Tarif 2 — üç kutuyu yan yana dizmek */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                <View style={{ width: 80, height: 80, backgroundColor: 'tomato' }} />
                <View style={{ width: 80, height: 80, backgroundColor: 'gold' }} />
                <View style={{ width: 80, height: 80, backgroundColor: 'skyblue' }} />
            </View>
        </View>
    );
}
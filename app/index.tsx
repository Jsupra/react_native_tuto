import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Logo from '../assets/images/favicon.png'

const Home = () => {
    return (
        <View style={styles.container}>
            <Image source={Logo}></Image>
            <Text style={styles.title}>salut</Text>
            <Text>deuxieme test</Text>

            <View>
                <Text style={styles.card}>
                    hello card
                </Text>
            </View>
        </View>

    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18
    },
    card: {
        backgroundColor: 'grey',
        padding: 20,
        borderRadius: 5,
        boxShadow: '4px 4px rgba(255, 255, 255, 1)'
    }
})
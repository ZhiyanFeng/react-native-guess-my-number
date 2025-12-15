import {StatusBar} from 'expo-status-bar';
import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import HeadComponent from "./src/components/HeadComponent";
import {useState} from "react";
import GameComponent from "./src/components/GameComponent";
import FootComponent from "./src/components/FootComponent";
import GuessNumberComponent from "./src/components/GuessNumberComponent";
import {generateRandomGuessNumber} from "./src/utils/random";

export default function App() {

    const [stepNumber, setStepNumber] = useState(0);
    const backGroundImg = require("./assets/images/dice.jpg");
    const [inputNumber, setInputNumber] = useState(0);
    const [guessNumbers, setGuessNumbers] = useState([]);
    const [guessing, setGuessing] = useState(false);
    const [currentGuess, setCurrentGuess] = useState(0);

    const updateInputNumber = (number) => {
        setInputNumber(number);
        setStepNumber(1);
        setGuessing(true);
    }
    const updateGuessNumber = (newGuess) => {
        setCurrentGuess(newGuess);
        setGuessNumbers((preGuessNumbers)=>[newGuess, ...preGuessNumbers]);
        console.log(guessNumbers);
        console.log('after');
        console.log(newGuess);
        console.log(currentGuess);
        console.log(guessNumbers);
    }
    const resetGame = () => {
        setStepNumber(0);
        setInputNumber(0);
        setGuessNumbers([]);
    }
    return (<ImageBackground
            source={backGroundImg}
            style={styles.image}
            resizeMode="cover" // Other options: 'contain', 'stretch', 'repeat', 'center'
        >

            <View style={styles.container}>
                <View style={styles.header}>
                    <HeadComponent step={stepNumber}/>
                </View>
                {
                    currentGuess ? <View style={styles.guessNumberInfo}>
                        <GuessNumberComponent currentGuess={currentGuess} />
                    </View>: null
                }
                <View style={styles.body}>
                    <GameComponent onConfirm={updateInputNumber} onReset={resetGame}
                                   onGuess={updateGuessNumber}/>
                </View>
                <View style={styles.foot}>
                    <FootComponent/>
                </View>
                <StatusBar style="light"/>

            </View>
        </ImageBackground>

    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 100, flex: 1, alignItems: "center", gap: 10
    }, guessNumberInfo: {
        flexBasis: 100, width: "90%", backgroundColor: "blue",
    }, image: {
        flex: 1,
    }, header: {
        alignItems: "center", justifyContent: "center", width: '60%', flexBasis: 70, backgroundColor: 'green',
    }, body: {
        width: '80%',
        marginBottom: 100,
        borderRadius: 10,
        flexBasis: 200,
        justifyContent: 'space-around',
        backgroundColor: 'brown',
    }, foot: {
        backgroundColor: 'red',
    }
});

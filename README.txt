CJ WORLD: LUANDA — PROTÓTIPO ANDROID

O que já funciona:
- Cidade 3D cartoon em Three.js
- Personagem em terceira pessoa
- Joystick táctil, correr e saltar
- Câmara que acompanha o jogador
- Ruas, edifícios, palmeiras e carros decorativos

GERAR APK (requer computador com Node.js e Android Studio):
1. npm install
2. npm run build
3. npx cap add android
4. npx cap sync android
5. npx cap open android
6. No Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s)

O APK debug costuma ficar em android/app/build/outputs/apk/debug/app-debug.apk.
Este ZIP é o projeto-fonte, não um APK compilado. A compilação Android precisa do Android SDK/Gradle.

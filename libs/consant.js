const helpTextMessage = `
Selamat datang!. Silahkan gunakan perintah yang tersedia berikut ini: 

--------

!help -> Untuk memunculkan perintah yang tersedia
!quote -> Generate kutipan secara acak
!news -> Generate berika terkini dari media
!quake -> Generate informasi gempa terkini dari BMKG
!follow [text] -> Bot akan mengikuti pesan anda
!halo -> Untuk menyapa bot

--------`;

const invalidCommandMessage = `Mohon maaf command tidak tersedia! 🙏`;

module.exports = {helpTextMessage, invalidCommandMessage};

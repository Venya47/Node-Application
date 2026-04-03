const emitter=require('./emitter');
const nodemailer=require('nodemailer');

// transporter setup
const transporter=nodemailer.createTransport({
    service:'gmail',
    auth: {
        user:'venyab05@gmail.com',// change
        pass:'lhlw pyty qbkc fqde'//  use app password (generated)
    }
});

// listen event
emitter.on('userRegistered',async (user) => {
console.log("Preparing to send email...");

try {
await transporter.sendMail({
            from:'venyab05@gmail.com',
            to:user.email,
            subject:'Welcome!',
            text:`Hello${user.name}, welcome!`
        });

        console.log("Email sent successfully!");
    }catch (err) {
c       onsole.log("Email error:",err);
    }
});
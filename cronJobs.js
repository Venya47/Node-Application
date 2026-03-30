const cron = require("node-cron");
//scheduling tasks that run repeatedly after some duration
try{
    
    cron.schedule("*/5 * * * * *", () => {
      console.log("Happy Venya");
    });
}
catch(err)
{
    console.log(err);
}

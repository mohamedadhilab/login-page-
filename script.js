

const express = require('express');
const session = require('express-session');
const app = express();
const nocache=require('nocache')

app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', './views');

const gmail="admin@gmail.com";
const password="123";

app.use(express.urlencoded({extended:true}));

app.use(express.json())

app.use(session({
    secret:'keyboard cat',
    resave:false,
    saveUninitialized:true,
}))

app.use(nocache())

app.get('/', (req, res) => {
     if(req.session.user){
         res.render('home')
        }else{
        res.render('login', { error: '' });
    }
});

app.post('/verify', (req, res) => {
    const email = req.body.email;
    const pass = req.body.password;
    console.log(req.body)
    if (email === gmail && pass === password) {
        req.session.user = email;     
        res.redirect('/');            
    } else {
        res.render('login', { error: "Wrong Email or Password" });
    }
});

app.get('/logout',(req,res)=>{

    req.session.destroy()

    res.render('login',{error:"Loged out"});
})


app.listen(3000, () => {
    console.log('Server running on port 3000');
});
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const PORT = process.env.PORT || 9000;

const app = express();
app.use(cors());
app.use(express.json());

app.post("/sendmail", (req, res) => {

	// s1: create transporter
	const transporter = nodemailer.createTransport({
    		service: "gmail",
    		auth: {
        		user: "classeskamalsir@gmail.com",
        		pass: "catehmhuuhdgpwkz"
    		}
	});

	// s2: email mein kya jayega
	let name = req.body.name;
	let phone = req.body.phone;
	let doubt = req.body.doubt;

	console.log(name + " " + phone + " " + doubt);

	 // s3: mail details
    	let mailOptions = {
        	from: "classeskamalsir@gmail.com",
        	to: "kamaltcstt3@gmail.com",
        	subject: "Doubt from " + name,
        	text: "Name = " + "\n" + name + "\nPhone = " + phone + "\nDoubt = " + doubt
    	};
	
	// s4 : send email
	transporter.sendMail(mailOptions)
	.then(response => {
		res.send("we will get back to you");	
	})
	.catch(error => {
		console.log("mail issue " + error);
		res.status(500).send("Some issue Try Later");
	});


});

app.listen(PORT, () => {
	console.log("ready to serve @ 9000");
});

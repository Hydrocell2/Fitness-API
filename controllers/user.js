const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
require('dotenv').config();

module.exports.registerUser = (req, res) => {
	let newUser = new User({
		email: req.body.email,
		password: bcrypt.hashSync(req.body.password, 10)
	});

	newUser.save()
	.then((user) => res.status(201).send({ message: "Registered Successfully" }))
	.catch(err => {
		res.status(500).send({ message: "Could not save user" });
	});
};

module.exports.loginUser = (req, res) => {
	User.findOne({ email: req.body.email })
	.then(user => {
		if(user == null){
			return res.status(404).send({ error: "No Email Found" });
		} else {
			const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password);
			if(isPasswordCorrect){
				return res.status(200).send({ 
					access: jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {})
				});
			} else {
				return res.status(401).send({ error: "Email and password do not match" });
			}
		}
	})
	.catch(err => res.status(500).send({ error: "Error finding user" }));
};

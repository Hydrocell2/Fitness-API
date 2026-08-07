const Workout = require("../models/Workout");

module.exports.addWorkout = (req, res) => {
	let newWorkout = new Workout({
		userId: req.user.id,
		name: req.body.name,
		duration: req.body.duration
	});

	newWorkout.save()
	.then(workout => res.status(201).send(workout))
	.catch(err => res.status(500).send({ error: "Could not save workout" }));
};

module.exports.getMyWorkouts = (req, res) => {
	Workout.find({ userId: req.user.id })
	.then(workouts => {
		if(workouts.length > 0){
			return res.status(200).send({ workouts });
		} else {
			return res.status(200).send({ message: "No workouts found" });
		}
	})
	.catch(err => res.status(500).send({ error: "Could not find workouts" }));
};

module.exports.updateWorkout = (req, res) => {
	let updatedWorkout = {
		name: req.body.name,
		duration: req.body.duration
	};

	Workout.findOneAndUpdate(
		{ _id: req.params.id, userId: req.user.id },
		updatedWorkout,
		{ new: true }
	)
	.then(workout => {
		if(workout){
			return res.status(200).send({ 
				message: "Workout updated successfully",
				updatedWorkout: workout
			});
		} else {
			return res.status(404).send({ error: "Workout not found" });
		}
	})
	.catch(err => res.status(500).send({ error: "Could not update workout" }));
};

module.exports.deleteWorkout = (req, res) => {
	Workout.findOneAndDelete({ _id: req.params.id, userId: req.user.id })
	.then(workout => {
		if(workout){
			return res.status(200).send({ message: "Workout deleted successfully" });
		} else {
			return res.status(404).send({ error: "Workout not found" });
		}
	})
	.catch(err => res.status(500).send({ error: "Could not delete workout" }));
};

module.exports.completeWorkoutStatus = (req, res) => {
	let updatedStatus = {
		status: "completed"
	};

	Workout.findOneAndUpdate(
		{ _id: req.params.id, userId: req.user.id },
		updatedStatus,
		{ new: true }
	)
	.then(workout => {
		if(workout){
			return res.status(200).send({ 
				message: "Workout status updated successfully",
				updatedWorkout: workout
			});
		} else {
			return res.status(404).send({ error: "Workout not found" });
		}
	})
	.catch(err => res.status(500).send({ error: "Could not update workout status" }));
};

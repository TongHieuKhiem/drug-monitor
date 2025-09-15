const Drugdb = require('../model/model'); // Import model

// 📌 Create a new drug
exports.create = (req, res) => {
    if (!req.body) {
        return res.status(400).send({ message: "Content cannot be empty!" });
    }

    const drug = new Drugdb({
        name: req.body.name,
        card: req.body.card,
        pack: req.body.pack,
        perDay: req.body.perDay,
        dosage: req.body.dosage
    });

    drug.save()
        .then(data => {
            console.log(`${data.name} added to the database`);
            res.redirect('/manage'); // Nếu gọi từ form web
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "There was an error while adding the drug"
            });
        });
};

// 📌 Find drugs (all or by id)
exports.find = (req, res) => {
    if (req.query.id) {
        const id = req.query.id;

        Drugdb.findById(id)
            .then(data => {
                if (!data) {
                    res.status(404).send({ message: "Can't find drug with id: " + id });
                } else {
                    res.send(data);
                }
            })
            .catch(err => {
                res.status(500).send({ message: "Error retrieving drug with id: " + id });
            });

    } else {
        Drugdb.find()
            .then(drugs => res.send(drugs))
            .catch(err => {
                res.status(500).send({
                    message: err.message || "An error occurred while retrieving drug information"
                });
            });
    }
};

exports.update = (req, res) => {
    if (!req.body) {
        return res.status(400).send({ message: "Cannot update with empty data" });
    }

    const id = req.params.id;

    Drugdb.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })
        .then(data => {
            if (!data) {
                res.status(404).send({ message: `Drug with id: ${id} cannot be updated` });
            } else {
                // Nếu gọi từ form web thì redirect về trang manage
                if (req.headers['content-type'] === 'application/x-www-form-urlencoded') {
                    res.redirect('/manage');
                } else {
                    res.send(data);
                }
            }
        })
        .catch(err => {
            console.error("❌ Update error:", err);
            res.status(500).send({ message: err.message || "Error in updating drug information" });
        });
};


// 📌 Delete a drug
exports.delete = (req, res) => {
    const id = req.params.id;

    Drugdb.findByIdAndDelete(id)
        .then(data => {
            if (!data) {
                res.status(404).send({ message: `Cannot delete drug with id: ${id}. Check ID.` });
            } else {
                res.send({ message: `${data.name} was deleted successfully!` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Could not delete drug with id=" + id });
        });
};

// 📌 Purchase a drug (reduce pack by 1)
exports.purchase = async (req, res) => {
    try {
        const id = req.params.id;
        const drug = await Drugdb.findById(id);

        if (!drug) {
            return res.status(404).send({ message: "Drug not found" });
        }

        if (drug.pack <= 0) {
            return res.status(400).send({ message: "Out of stock" });
        }

        drug.pack -= 1;
        await drug.save();

        res.send({ message: "Purchase successful", drug });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

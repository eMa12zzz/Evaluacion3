import modelA from "../models/admins.js"


const controllerAdmin = {};

controllerAdmin.getAdmin = async (req, res) => {
    try {
        const admins = modelA.find();
        return res.status(200).json(admins);
    } catch (error) {
        console.log(error + "Error")
         return res.status(500).json("Internal server error")
    }
}

controllerAdmin.insertAdmin = async (req, res) => {
    try {
        let {name, email, password}= req.body;

    const newAdmin = new modelA({name, email, password});
    await newAdmin.save

    return res.status(201).json("Admin saved")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")
    }
}

controllerAdmin.updateAdmin = async (req, res) => {
    try {
        let{name, email, password}= req.body;

        const updateAdmin = await modelA.findByIdAndUpdate(
            req.params.id,
            {
                name, 
                email,
                password
            },
            {new: true}
        )

        if (!updateAdmin) {
            return res.status(404).json("Admin not found")
        }

        return res.status(200).json("Admin updated")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")
    }
}

controllerAdmin.deleteAdmin =async (req, res) => {
    try {
        const deleteAdmin = await modelA.findByIdAndDelete(req.params.id)

        if (!deleteAdmin) {
            return res.status(404).json("Error deleted admin")
        }

        return res.status(200).json("Admin deleted")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")   
    }

}

export default controllerAdmin;
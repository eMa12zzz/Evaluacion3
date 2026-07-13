import modelC from "../../models/clients.js"


const controllerClient = {};

controllerClient.getClient = async (req, res) => {
    try {
        const clients = modelC.find();
        return res.status(200).json(clients);
    } catch (error) {
        console.log(error + "Error")
         return res.status(500).json("Internal server error")
    }
}

controllerClient.insertClient = async (req, res) => {
    try {
        let {name, email, password}= req.body;

    const newClient = new modelC({name, email, password});
    await newClient.save

    return res.status(201).json("client saved")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")
    }
}

controllerClient.updateClient = async (req, res) => {
    try {
        let{name, email, password}= req.body;

        const updateClient = await modelC.findByIdAndUpdate(
            req.params.id,
            {
                name, 
                email,
                password
            },
            {new: true}
        )

        if (!updateClient) {
            return res.status(404).json("Client not found")
        }

        return res.status(200).json("Clients updated")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")
    }
}

controllerClient.deleteClient =async (req, res) => {
    try {
        const deleteClient = await modelC.findByIdAndDelete(req.params.id)

        if (!deleteClient) {
            return res.status(404).json("Error deleted client")
        }

        return res.status(200).json("Client deleted")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")   
    }

}

export default controllerClient;
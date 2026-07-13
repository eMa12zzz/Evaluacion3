import modelT from "../models/tickets.js"


const controllerTicket = {};

controllerTicket.getTicket = async (req, res) => {
    try {
        const tickets = modelT.find();
        return res.status(200).json(tickets);
    } catch (error) {
        console.log(error + "Error")
         return res.status(500).json("Internal server error")
    }
}

controllerTicket.insertTicket = async (req, res) => {
    try {
        let {name, email, password}= req.body;

    const newTicket = new modelT({name, email, password});
    await newTicket.save

    return res.status(201).json("Ticket saved")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")
    }
}

controllerTicket.updateTicket = async (req, res) => {
    try {
        let{name, email, password}= req.body;

        const updateTicket = await modelT.findByIdAndUpdate(
            req.params.id,
            {
                name, 
                email,
                password
            },
            {new: true}
        )

        if (!updateTicket) {
            return res.status(404).json("Ticket not found")
        }

        return res.status(200).json("Ticket updated")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")
    }
}

controllerTicket.deleteTicket =async (req, res) => {
    try {
        const deleteTicket = await modelT.findByIdAndDelete(req.params.id)

        if (!deleteTicket) {
            return res.status(404).json("Error deleted ticket")
        }

        return res.status(200).json("Ticket deleted")
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error")   
    }

}

export default controllerTicket;
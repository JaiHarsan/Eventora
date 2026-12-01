//to validate the data

function validateSchema(req,res,next){
    const {name,email,event,age}  = req.body
    if(typeof name !== "string" || typeof email !== "string" ||
    typeof event !== "string" || typeof age !== "number"){
        return res.json({
            "message" : "Invalid Input"
        })
    }
    if(name.trim() === "" || email.trim() === "" || event.trim() === "" ||
        age < 18 || age > 60){
            return res.json({
                "message" : "Invalid Input"
            })
    }
    next()

}

export default validateSchema
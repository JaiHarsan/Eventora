//to validate the data

function validateSchema(req,res,next){
    const {name,email,age}  = req.body
    if(typeof name !== "string" || typeof email !== "string" ||
    typeof age !== "number"){
        return res.json({
            "message" : "Invalid Input"
        })
    }
    if(name.trim == "" || email.trim == ""  ||
        age < 18 || age > 50){
            return res.json({
                "message" : "Invalid Input"
            })
        }
}

export default validateSchema
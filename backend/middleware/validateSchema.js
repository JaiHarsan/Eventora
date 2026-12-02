
function validateSchema(req, res, next) {

    const {
        title,
        description,
        category,
        date,
        location,
        price,
        capacity
    } = req.body;

    if (
        typeof title !== "string" ||
        typeof description !== "string" ||
        typeof category !== "string" ||
        typeof location !== "string" ||
        date === undefined ||
        price === undefined ||
        capacity === undefined
    ) {
        return res.status(400).json({
            message: "Invalid Input"
        });
    }

    if (
        title.trim() === "" ||
        description.trim() === "" ||
        category.trim() === "" ||
        location.trim() === "" ||
        isNaN(Date.parse(date)) ||
        !Number.isFinite(Number(price)) ||
        !Number.isInteger(Number(capacity)) ||
        Number(price) < 0 ||
        Number(capacity) <= 0
    ) {
        return res.status(400).json({
            message: "Invalid Input"
        });
    }

    req.body.price = Number(price);
    req.body.capacity = Number(capacity);

    next();
}

export default validateSchema;

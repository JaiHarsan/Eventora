
import sanitizeHtml from "sanitize-html";

const sanitizeOutput = (text) => {
    if (typeof text !== "string") {
        return "";
    }

    return sanitizeHtml(text, {
        allowedTags: [],
        allowedAttributes: {}
    }).trim();
};

export default sanitizeOutput;


// import sanitizeHtml from "sanitize-html";

// const sanitizeOutput = (text) => {
//     return sanitizedHtml(text,{
//         allowedTags : [],
//         allowedAttributes : {}
//     }).trim()
// }

// export default sanitizeOutput

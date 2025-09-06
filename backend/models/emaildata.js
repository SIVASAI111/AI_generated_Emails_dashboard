import mongoose from "mongoose";

const EmailSchema = new mongoose.Schema({
    sender:{ type: String,
             required:true
           },
    
    subject:{type: String,
            required:true
            },
            
    body: { type: String, 
          required: true 
          },

    sent_date: { type: Date, 
               required: true 
               },


        //ai fields       
    sentiment: { type: String, 
              default: null
               },   

    priority: { type: String, 
             default: null
            }, 
            


     source: { type: String, 
             enum: ["csv", "imap"], 
             default: "csv" }, // where the email came from

     status: { type: String, 
             enum: ["pending", "drafted", "resolved"], 
             default: "pending" }, // workflow state

     aiResponse: { type: String }, // AI draft reply
     extracted: {
               phones: [String],
               emails: [String],
               intent: [String],
                },// holds { phones: [], emails: [], intent: "billing" } 
                       
},{ timestamps: true });

EmailSchema.index({ sender: 1, subject: 1, sent_date: 1 }, { unique: true });

const Email = mongoose.model("Email",EmailSchema);

export default Email;
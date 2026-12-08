//// codes for mongodb to run and edit this exp 9
// // mongosh
// // use studentDB
// // test> use studentDB
// // switched to db studentDB
// // studentDB> use studentdb
// // switched to db studentdb
// // studentdb> show collections
// // students
// studentdb> db.students.insertMany([
// |   {name: "Rahul", age: 21, course: "BCA"},
// |   {name: "Aman", age: 19, course: "B.Tech"},
// |   {name: "Priya", age: 22, course: "BCA"},
// |   {name: "Neha", age: 20, course: "BBA"},
// |   {name: "Rohan", age: 23, course: "B.Tech"}
// | ])
// Uncaught:
// MongoBulkWriteError: E11000 duplicate key error collection: studentdb.students index: email_1 dup key: { email: null }
// Result: BulkWriteResult {
//   insertedCount: 1,
//   matchedCount: 0,
//   modifiedCount: 0,
//   deletedCount: 0,
//   upsertedCount: 0,
//   upsertedIds: {},
//   insertedIds: { '0': ObjectId('6b17a41eef0f60c459eff374') }
// }
// Write Errors: [
//   WriteError {
//     err: {
//       index: 1,
//       code: 11000,
//       errmsg: 'E11000 duplicate key error collection: studentdb.students index: email_1 dup key: { email: null }',
//       errInfo: undefined,
//       op: {
//         name: 'Aman',
//         age: 19,
//         course: 'B.Tech',
//         _id: ObjectId('6b17a41eef0f60c459eff375')
//       }
//     }
//   }
// ]
// studentdb> db.students.find({age: {$gt: 20}})
// [
//   {
//     _id: ObjectId('6b17a41eef0f60c459eff374'),
//     name: 'Rahul',
//     age: 21,
//     course: 'BCA'
//   }
// ]
// studentdb> db.students.updateOne(
// |   {name: "Rahul"},
// |   {$set: {age: 24}}
// | )
// {
//   acknowledged: true,
//   insertedId: null,
//   matchedCount: 1,
//   modifiedCount: 1,
//   upsertedCount: 0
// }
// studentdb> db.students.deleteOne({name: "Aman"})
// { acknowledged: true, deletedCount: 0 }
// studentdb> db.students.find()
// [
//   {
//     _id: ObjectId('6b17a41eef0f60c459eff374'),
//     name: 'Rahul',
//     age: 24,
//     course: 'BCA'
//   }
// ]
// studentdb> 
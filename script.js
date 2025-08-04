// Yêu cầu 1: collection products
db.products.insertMany(
    [
        { name: "Quần Thể Thao Nam", price: 200, category: "Quần áo nam" },
        { name: "Dép Nữ", price: 150, category: "Giày dép nữ" },
        { name: "Vợt Wilson", price: 800, category: "Phụ kiện thể thao" },
    ]
)

// yêu cầu 2: collection orders
// insertOne
db.orders.insertOne(
    { orderId: "ORD123", customerName: "Alice", orderDate: ISODate("2025-01-07"), totalAmount: 7 }
)
// insertMany
db.orders.insertMany(
    [
        { orderId: "ORD124", customerName: "Sarah", orderDate: ISODate("2025-07-07"), totalAmount: 2 },
        { orderId: "ORD125", customerName: "Tèo", orderDate: ISODate("2024-06-07"), totalAmount: 5 },
        { orderId: "ORD126", customerName: "Tẹo", orderDate: ISODate("2025-08-03"), totalAmount: 7 },
        { orderId: "ORD127", customerName: "Tí", orderDate: ISODate("2025-05-20"), totalAmount: 3 }
    ]
)

// collection users
// Yêu cầu 3  
db.users.insertMany([
    { name: "Alice", email: "alice@gmail.com", age: 27 },
    { name: "Baby Shark", email: "babyshark@gmail.com", age: 10 },
    { name: "Big Shark", email: "bigshark@gmail.com", age: 15 },
    { name: "Dou Dou", email: "doudou@gmail.com", age: 19 },
    { name: "Thị A", email: "athi@gmail.com", age: 51 },
    { name: "Văn B", email: "vanb@gmail.com", age: 39 },
    { name: "Geogre", email: "geogre@gmail.com", age: 25 },
    { name: "Ronaldo", email: "ronaldo@gmail.com", age: 41 },
])

// Yêu cầu 4 
db.users.find(
    { age: { $gt: 25 } },
    { name: 1, email: 1, _id: 0 }
)

// Yêu cầu 5 
db.users.updateOne(
    { name: "Alice" },
    { $set: { age: 31 } }
)

// Yêu cầu 6
db.users.deleteMany(
    { age: { $lt: 20 } }
)

// Yêu cầu 7 
db.users.find().sort({ age: -1 }).limit(3)

// Yêu cầu 8 
db.users.find(
    {},
    { name: 1, age: 1, _id: 0 }
).sort({ age: -1 }).limit(3)

// Yêu cầu 9
db.users.aggregate([
    { $group: { _id: "$age", total: { $sum: 1 } } }
])

// Yêu cầu 10 
db.users.aggregate([
    { $match: { age: { $gt: 25 } } },
    { $group: { _id: null, avgAge: { $avg: "$age" } } }
])
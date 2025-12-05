console.log("Map Topic Start")
let setting = new Map()

setting.set("Apple",500)
setting.set("Orange",350)

console.log("value after cheack key Apple")
console.log(setting.has("Apple"))
console.log("map size")
console.log(setting.size)
console.log("get all map items")
console.log(setting)
console.log("get value of key Apple")
console.log(setting.get("Apple"))
console.log("delete key Apple from map")
console.log(setting.delete("Apple"))
console.log("clear all map items")
console.log(setting.clear())


console.log("map End here!")

console.log("Set Topic Start")
let arr = [10,20,30,40,50,10,20,30]
console.log("orignal Array" + arr)
let setser =new Set(arr)
console.log(setser)
console.log("after adding value = 60")

console.log(setser.add(60))
console.log("After Deleting 30")
console.log(setser.delete(30))

console.log("Set End here!")
// let setset = new Set()
// setset.add("abc")
// console.log(setset)
const showNumber = (arrElement) =>  `Number : ${arrElement}`  ;

const makeDollar = (arrElement) =>  `$${arrElement}`;

const addFive = (arrElement) =>  arrElement + 5 ;


const arr = [1,2,3,4,5,7,8];
const arr2 = [11,62,83,74,85,57,28];
const data = "Hello Dunia !";
const data2 = 2000;


const editArrWithFnCallBack= (dataArr,callback) => {
  if(!Array.isArray(dataArr)){
    console.log("input invalid, data must be of array type")
  }
  for(let i = 0 ; i < arr.length ; i++){
    console.log(callback(arr[i]))
  }
}

editArrWithFnCallBack(arr,showNumber)
editArrWithFnCallBack(arr2,showNumber)
editArrWithFnCallBack(arr,makeDollar)
editArrWithFnCallBack(arr2,makeDollar)
editArrWithFnCallBack(arr,addFive)
editArrWithFnCallBack(arr2,addFive)
editArrWithFnCallBack(data,addFive)
editArrWithFnCallBack(data2,makeDollar)

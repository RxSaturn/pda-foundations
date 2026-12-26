import { expect } from "vitest";

{// Sum of Values a + b =====================================================================
interface Add{
    a: number,
    b: number
};

function addValues(add: Add){
    return add.a + add.b;
};

console.log("The sum of a + b is" , addValues({a:10, b:20}));
}//end;

{// Find and Calculate Area of Square or rectangle ==========================================
class Square{
    w: number;
    constructor(w:number){
        this.w = w;
    };
};

class Rectangle extends Square{
    h: number;
    constructor(w: number, h: number){
        super(w);
        this.h = h;
    };
};

type Shape = Square | Rectangle;

function calculateArea(s: Shape){
    if(s instanceof Rectangle){
        return s.w * s.h;
    }else{
        return s.w **2;
    };
};

console.log("The area calculated is" , calculateArea({h:2, w:4}));
}//end;

{// Transform Number or String into Number ==================================================
function asNumber(val: Number | String): number{
    return Number(val)
}

console.log("The number transformed is" , asNumber('50.5'));
}//end;

{// Length of a Vector2D ====================================================================
interface Vector2D{
    x: number;
    y: number;
};

function calculateLength(v: Vector2D){
    return Math.sqrt(v.x **2 + v.y **2);
};

console.log('Length of vector' , calculateLength({x:3,y:6}));

interface NamedVector{
    name: string;
    x: number;
    y: number;
};

const v: NamedVector = {x:3, y:4, name:'Pythagoras'};

console.log('Named Vector' , v.name , calculateLength(v));
}//end;

{// Length of a Vector3D ====================================================================
interface Vector3D{
    x: number;
    y: number;
    z: number;
};

function calculateLengthL1(v: Vector3D){
    return Math.abs(v.x) + Math.abs(v.y) + Math.abs(v.z);
};

console.log('Length Vector3D' , calculateLengthL1({x:3, y:4, z:5}));
}//end;

{// SmallNumber =============================================================================
class SmallNumContainer{
    num: number;
    constructor(num: number){
        if(num < 0 || num >= 10){
            throw new Error(`You gave me ${num} instead of 0-9.`);
        };
        this.num = num;
    };
};


const a = new SmallNumContainer(5);
const b: SmallNumContainer = {num: 2045};

console.log(a,b);
}//end;

{// DataBase Mockup =============================================================================
interface Author{
    first: string;
    last: string;
};

interface DB{
    runQuery: (sql: string) => any[];
};

function getAuthors(database: DB): Author[]{
    const authorRows = database.runQuery(`SELECT first, last FROM authors`);
    return authorRows.map(row => ({first: row[0], last: row[1]}));
};

/* test('getAuthors', () => {
    const authors = getAuthors({
        runQuery(sql: string) {
         return[['Nome1', 'Nome2'],['First','Last']];   
        }
    });
    expect(authors).toEqual([
        {first: 'Nome1', last: 'Nome2'},
        {first: 'First', last: 'Last'}
    ]);
}); */

}//end;


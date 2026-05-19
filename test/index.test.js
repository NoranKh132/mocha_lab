var expect = require("chai").expect;
var assert = require("chai").assert;
var should = require("chai").should();

var {
    capitalizeText,
    createArray
} = require("../index");

describe("unit test for capitalizeText Function", function(){
    it("should return a string", function(){
        assert.typeOf(capitalizeText("iti"), "string");
    });

    it("should capitalize input string", function(){
        expect(capitalizeText("iti")).to.equal("ITI");
    });

    it("should throw TypeError if input is number", function(){
        expect(()=>(capitalizeText(12))).to.throw(TypeError, "parameter should be string");
    });

    it("returned value should not equal hello", function(){
        expect(capitalizeText("iti")).to.not.equal("hello");
    });

});
// ////////////
describe("unit test for createArray Function", function(){
    let i = 1;
    beforeEach(function(){
        i++;
    });

    it("should return array", function(){ 
        createArray(i).should.be.an("array");
    });

    it("should return array of length 3 and include 1", function() {
        expect(createArray(i)).to.include(1).that.have.lengthOf(i);
    });

    it("pending test case");


});
////////////////
////////////////////////


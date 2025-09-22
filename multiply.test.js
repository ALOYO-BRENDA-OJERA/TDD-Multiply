const chai = require('chai');
const expect = chai.expect;
const multiply = require('./multiply'); // same folder, no ../

describe('Multiply Function', function() {

    // first test
    it('should return 1 when multiplying 1 and 1', function() {    
        expect(multiply(1, 1)).to.equal(1);
    });

it('should return 4 when multiplying 2 and 2', function() {
        expect(multiply(2, 2)).to.equal(4);
    });
    

});

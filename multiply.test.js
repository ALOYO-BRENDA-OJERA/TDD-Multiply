const chai = require('chai');
const expect = chai.expect;
const multiply = require('./multiply'); // same folder, no ../

describe('Multiply Function', function() {

    // first test
    it('should return 1 when multiplying 1 and 1', function() {    
        expect(multiply(1, 1)).to.equal(1);
    });


    

});

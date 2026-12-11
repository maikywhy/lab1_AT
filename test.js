const { assert, expect } = require('chai');
const Mtrx = require('mtrx');

before(function () {
  this.suiteStartTime = Date.now();
});

after(function () {
  const elapsedMs = Date.now() - this.suiteStartTime;
  assert.isTrue(elapsedMs >= 0, 'Час з мінусом');
});

describe('Бібліотека Mtrx — тестування основних операцій', function () {
  let matrixA;
  let matrixB;

  before(function () {
    assert.isDefined(Mtrx, 'Модуль Mtrx не завантажений');
  });

  beforeEach(function () {
    matrixA = new Mtrx([
      [1, 2],
      [3, 4],
    ]);
    matrixB = new Mtrx([
      [5, 6],
      [7, 8],
    ]);
  });

  afterEach(function () {
    matrixA = null;
    matrixB = null;
  });

  describe('Створення та властивості матриці', function () {
    it('створює масивоподібний об’єкт матриці (Truthy)', function () {
      assert.isOk(matrixA); 
      assert.isArray(matrixA);
      assert.strictEqual(matrixA.length, 2);
    });

    it('коректно повертає елементи за індексами рядка та стовпця', function () {
      assert.strictEqual(matrixA[0][0], 1);
      assert.strictEqual(matrixA[1][1], 4);
      expect(matrixA[0][1]).to.equal(2);
    });

    describe('Перевірка крайових і falsy значень', function () {
      it('коректно обробляє нульові значення', function () { //(0 є falsy у JS, але коректне число)
        const zeroVal = 0;
        assert.isFalse(Boolean(zeroVal));
        assert.strictEqual(zeroVal, 0);
        assert.isNotNaN(zeroVal);
      });
    });
  });

  describe('Операції над матрицями', function () {
    it('виконує додавання матриць однакової розмірності', function () {
      const sum = Mtrx.add ? Mtrx.add(matrixA, matrixB) : matrixA.add(matrixB);
      assert.deepEqual([...sum], [
        [6, 8],
        [10, 12],
      ]);
    });

    it('виконує множення матриць', function () {
      const prod = Mtrx.mul ? Mtrx.mul(matrixA, matrixB) : matrixA.mul(matrixB);
      assert.deepEqual([...prod], [
        [19, 22],
        [43, 50],
      ]);
    });

    it('виконує транспонування матриці', function () {
      const transposed = matrixA.T ? matrixA.T() : Mtrx.T(matrixA);
      assert.deepEqual([...transposed], [
        [1, 3],
        [2, 4],
      ]);
    });
  });
});
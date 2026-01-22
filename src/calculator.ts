export const add = (a: number, b: number) => a + b;
export const subtract = (a: number, b: number) => a - b;
export const multiply = (a: number, b: number) => a * b;
export const divide = (a: number, b: number) => a / b;
export const modulo = (a: number, b: number) => a % b;

export const addAction = {
  type: 'ADD',
  payload: {
    a: 1,
    b: 2
  }
};

export const subtractAction = {
  type: 'SUBTRACT',
  payload: {
    a: 1,
    b: 2
  }
}

export function isAddAction(action: { type: string; payload: { a: number; b: number } }): boolean {
  return action.type === 'ADD'
}

type typeGroupInfo = {
  id: string;
  name: string;
  members: string[];
  timestamp: string;
  settled: boolean;
  active: boolean;
};

type typeExpenseObj = {
  id: string;
  title: string;
  amount: string;
  paidBy: string;
  sharedAmong: string[];
  timestamp: string;
};

type typeExpenseInfo = {
  // id: string;
  groupId: string;
  expenses: typeExpenseObj[];
};

type typeSingleExpenseInfo = {
  groupId: string;
  expenses: typeExpenseObj;
};

export {
  typeExpenseInfo,
  typeExpenseObj,
  typeGroupInfo,
  typeSingleExpenseInfo,
};

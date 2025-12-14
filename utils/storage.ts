import AsyncStorage from "@react-native-async-storage/async-storage";
import { typeGroupInfo } from "./types";

const GROUP_DATA = "@groupData";
const EXPENSE_DATA = "@expenseData";
const SETTLED_DATA = "@settledData";

const getAllGroups = async (): Promise<typeGroupInfo[]> => {
  try {
    const allGroupsData = await AsyncStorage.getItem(GROUP_DATA);
    return allGroupsData ? JSON.parse(allGroupsData) : [];
  } catch (error) {
    console.log("Error: ", error);
    return [];
  }
};

const addNewGroup = async (groupData: typeGroupInfo): Promise<boolean> => {
  try {
    const storedGroupData = await getAllGroups();
    //adding new data to array
    const allGroupData = [...storedGroupData, groupData];
    //and then making active true of new data and false of all others.
    for (const group of allGroupData) {
      if (group.id === groupData.id) {
        group.active = true;
      } else {
        group.active = false;
      }
    }

    const sortedGroupData = allGroupData.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    await AsyncStorage.setItem(GROUP_DATA, JSON.stringify(sortedGroupData));
    return true;
  } catch (error) {
    console.log("Error: ", error);
    return false;
  }
};

const getActiveGroup = async (): Promise<typeGroupInfo | null> => {
  try {
    const storedGroupData = await getAllGroups();
    // Find the group that is actually marked as active and is not settled
    const activeGroup = storedGroupData.find(
      (group) => group.active && !group.settled
    );
    return activeGroup || null;
  } catch (error) {
    console.log("Error: ", error);
    return null;
  }
};

export { addNewGroup, getActiveGroup };

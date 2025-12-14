import { OutlineBtn, PrimaryBtn, WhiteBtn } from "@/components/ui/Buttons";
import ContextMenu from "@/components/ui/ContextMenu";
import Dashline from "@/components/ui/Dashline";
import { brandColors } from "@/constants/colors";
import { sortStrAsc } from "@/utils/sortData";
import { addNewGroup, getActiveGroup } from "@/utils/storage";
import {
  typeExpenseInfo,
  typeGroupInfo,
  typeSingleExpenseInfo,
} from "@/utils/types";
import { Feather, Ionicons } from "@expo/vector-icons";
import { randomUUID as generateRandomId } from "expo-crypto";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import Modal from "react-native-modal";
import { SafeAreaView } from "react-native-safe-area-context";

const Group = () => {
  const [grpModalVisible, setGrpModalVisible] = useState<boolean>(false);
  const [expModalVisible, setExpModalVisible] = useState<boolean>(false);
  // const [delModalVisible, setDelModalVisible] = useState<boolean>(false);
  const [member, setMember] = useState<string>("");
  // const [activeGroup, setActiveGroup] = useState<typeGroupInfo | null>(null);
  const [activeGroup, setActiveGroup] = useState<typeGroupInfo | null>({
    id: "fjihiskd-nfjnsjknf",
    name: "Mustang Trip",
    members: ["Andrew", "Bob", "Erick", "Lenny", "Peter", "Victor"],
    timestamp: new Date().toISOString(),
    settled: false,
    active: true,
  });
  // const [expenses, setExpenses] = useState<typeExpenseInfo | null>(null);
  const [expenseData, setExpenseData] = useState<typeExpenseInfo | null>({
    // id: "expense_id_1",
    groupId: "group_id_1",
    expenses: [
      {
        id: "expense-id-1",
        title: "Breakfast Bill",
        amount: "3000",
        paidBy: "Erick",
        sharedAmong: ["Andrew", "Erick", "Bob", "Victor"],
        timestamp: new Date().toISOString(),
      },
      {
        id: "expense-id-2",
        title: "Taxi fare",
        amount: "1000",
        paidBy: "Bob",
        sharedAmong: ["Erick", "Lenny", "Peter", "Victor"],
        timestamp: new Date().toISOString(),
      },
      {
        id: "expense-id-3",
        title: "Park TIcket",
        amount: "2000",
        paidBy: "Victor",
        sharedAmong: ["Lenny", "Peter", "Victor"],
        timestamp: new Date().toISOString(),
      },
    ],
  });

  const [expenseInfo, setExpenseInfo] = useState<typeSingleExpenseInfo>({
    groupId: activeGroup ? activeGroup.id : "",
    expenses: {
      id: "",
      title: "",
      amount: "",
      paidBy: "",
      sharedAmong: [],
      timestamp: "",
    },
  });

  const [groupError, setGroupError] = useState<{
    groupErr: string;
    memberErr: string;
  }>({
    groupErr: "",
    memberErr: "",
  });
  const [expenseError, setExpenseError] = useState<{
    titleErr: string;
    amountErr: string;
    paidByErr: string;
    sharedByErr: string;
  }>({
    titleErr: "",
    amountErr: "",
    paidByErr: "",
    sharedByErr: "",
  });
  const [groupInfo, setGroupInfo] = useState<typeGroupInfo>({
    id: "",
    name: "",
    members: [],
    timestamp: "",
    settled: false,
    active: false,
  });

  interface droopDwnMap {
    label: string;
    value: string;
  }
  const [dropdownMap, setDropdownMap] = useState<droopDwnMap[]>([]);

  useEffect(() => {
    // callActiveGroup();
    manageDropdownData();
  }, []);

  const callActiveGroup = async () => {
    const activeGroupData = await getActiveGroup();
    setActiveGroup(activeGroupData);
    manageDropdownData();
  };

  const manageDropdownData = () => {
    if (activeGroup?.members) {
      const dropdowmMappingData = activeGroup?.members?.map((mem) => ({
        label: mem,
        value: mem,
      }));
      setDropdownMap(dropdowmMappingData);
    }
  };

  const toggleGrpModal = () => {
    // setGrpModalVisible(!grpModalVisible);
    if (grpModalVisible) {
      setGrpModalVisible(false);
      setGroupInfo({
        id: "",
        name: "",
        members: [],
        timestamp: "",
        settled: false,
        active: false,
      });
    } else {
      setExpModalVisible(false);
      setGrpModalVisible(true);
    }
  };

  const toggleExpModal = () => {
    // setGrpModalVisible(!grpModalVisible);
    if (expModalVisible) {
      setExpModalVisible(false);
      setExpenseInfo({
        groupId: activeGroup ? activeGroup.id : "",
        expenses: {
          id: "",
          title: "",
          amount: "",
          paidBy: "",
          sharedAmong: [],
          timestamp: "",
        },
      });
    } else {
      setGrpModalVisible(false);
      setExpModalVisible(true);
    }
  };

  // const toggleDelModal = () => {
  //   setDelModalVisible(!delModalVisible);
  // };

  const handleAddMember = () => {
    setGroupError((prev) => ({ ...prev, memberErr: "" }));
    if (member.trim() && !groupInfo.members.includes(member)) {
      const currentMembers = [...groupInfo.members, member];
      const sortedMembers = sortStrAsc(currentMembers);

      setGroupInfo((prev) => ({ ...prev, members: sortedMembers }));
      setMember("");
    }
    if (groupInfo.members.includes(member)) {
      setGroupError((prev) => ({
        ...prev,
        memberErr: "Name already taken. Try adding a last name or nickname.",
      }));
    }
  };

  const handleGroupName = (text: string) => {
    setGroupError((prev) => ({ ...prev, groupErr: "" }));
    setGroupInfo((prev) => ({ ...prev, name: text }));
  };

  const handleAddGroup = async () => {
    try {
      if (groupInfo.name.trim() && groupInfo.members.length > 1) {
        const groupDataWithId = {
          ...groupInfo,
          id: generateRandomId(),
          timestamp: new Date().toISOString(),
        };

        console.log("data to be saved in async storage: ", groupDataWithId);
        const checkIfAdded = await addNewGroup(groupDataWithId);

        toggleGrpModal();
        // callActiveGroup();
      } else {
        console.log("either of field is blank.");
        if (!groupInfo.name.trim())
          setGroupError((prev) => ({
            ...prev,
            groupErr: "Group name is required",
          }));
        if (groupInfo.members.length < 2)
          setGroupError((prev) => ({
            ...prev,
            memberErr: "At least two members are required",
          }));
      }
    } catch (err) {
      console.log("Error: ", err);
    }
  };

  const handleRemovePerson = (memberArg: string) => {
    const filteredMembers = groupInfo.members.filter(
      (member) => member !== memberArg
    );
    setGroupInfo((prev) => ({ ...prev, members: filteredMembers }));
  };

  const handlePressNewGroupBtn = () => {
    setMember("");
    setGroupError((prev) => ({ ...prev, groupErr: "", memberErr: "" }));
    setGroupInfo((prev) => ({
      ...prev,
      id: "",
      name: "",
      members: [],
      timestamp: "",
      settled: false,
    }));
    toggleGrpModal();
  };

  const handleSeeAllGroups = () => {
    console.log("see all groups option selected");
  };
  const handleSettleGroup = () => {
    console.log("settle group button selected");
  };
  const handleAddExpenses = () => {
    const expenseData = {
      ...expenseInfo,
      groupId: activeGroup?.id,
      expenses: {
        ...expenseInfo.expenses,
        id: generateRandomId(),
        timestamp: new Date().toISOString(),
      },
    };
    console.log("expense data to be added: ", expenseData);
  };

  const getRandomColor = (): string => {
    // return profileColors[Math.floor(Math.random() * profileColors.length)];
    // return brandColors.brandSecondary;
    // return "#ddd";
    return "#b3cff9";
  };

  const handleSplitPerson = (memberArg: string) => {
    setExpenseError((prev) => ({
      ...prev,
      sharedByErr: "",
    }));

    const existingMembers = expenseInfo?.expenses?.sharedAmong;
    let copiedMembers = [...existingMembers];
    if (copiedMembers.includes(memberArg)) {
      copiedMembers = copiedMembers.filter((mem) => mem !== memberArg);
    } else {
      copiedMembers.push(memberArg);
    }

    if (copiedMembers.length > 1) {
      copiedMembers = sortStrAsc(copiedMembers);
    }
    setExpenseInfo((prev) => ({
      ...prev,
      expenses: { ...prev.expenses, sharedAmong: copiedMembers },
    }));
  };

  const handleExpenseTitle = (text: string) => {
    setExpenseError((prev) => ({
      ...prev,
      titleErr: "",
    }));
    setExpenseInfo((prev) => ({
      ...prev,
      expenses: {
        ...prev.expenses, // keep all existing expense properties
        title: text, // update only the title
      },
    }));
    console.log("expense title is", text);
  };
  const handleExpenseAmount = (text: string) => {
    setExpenseError((prev) => ({
      ...prev,
      amountErr: "",
    }));
    setExpenseInfo((prev) => ({
      ...prev,
      expenses: {
        ...prev.expenses,
        amount: text,
      },
    }));
    console.log("expense amount is ", text);
  };

  const callAwaitToDelete = (expId: string) => {
    console.log("expense with id " + expId + " will be deleted");
  };
  const handleDeleteExpense = (expId: string, expTitle: string) => {
    Alert.alert(
      "Delete Expense",
      `Are you sure you want to delete expense "${expTitle}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => callAwaitToDelete(expId),
        },
      ]
    );
  };
  // const handleOpenExpenseForm = ()=> {

  // }

  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      {activeGroup ? (
        <View className="flex-1 screen-bg relative">
          <ScrollView className="px-4" showsVerticalScrollIndicator={false}>
            <View className="secondary-card mt-6 py-6 px-0 rounded-2xl flex-col gap-5">
              <View className="flex-row px-6 justify-between">
                <Text className="h1-txt white-txt flex-1 mr-3 text-left">
                  {activeGroup.name}
                </Text>
                <ContextMenu
                  menu1Text="Add new group"
                  // menu1Icon="add-outline"
                  menu1IconSize={20}
                  menu1Event={handlePressNewGroupBtn}
                  menu2Text="View all groups"
                  // menu2Icon="list-outline"
                  menu2IconSize={18}
                  menu2Event={handleSeeAllGroups}
                />
              </View>
              <View className="flex-row -mt-2 w-full justify-center items-center">
                <View className="w-3 h-5 screen-bg rounded-tr-full rounded-br-full" />
                <Dashline styleCss="flex-1" />
                <View className="w-3 h-5 screen-bg rounded-tl-full rounded-bl-full" />
              </View>
              {/* <View className="flex-row flex-wrap  gap-2"> */}
              <View className="flex-row flex-wrap px-6">
                {activeGroup.members.length > 1 &&
                  activeGroup.members.map((member, index) => (
                    // <View
                    //   key={index}
                    //   className="py-[0.4rem] px-4 white-bdr rounded-full"
                    // >
                    //   <Text className="white-txt text-center">
                    //     {member}
                    //   </Text>
                    // </View>
                    <View
                      style={{ backgroundColor: getRandomColor() }}
                      key={index}
                      className={`size-10 -mr-3 border-2 brand-bg border-white flex-row justify-center items-center white-bdr rounded-full`}
                    >
                      <Text className="brand-txt font-semibold text-sm text-center">
                        {member.charAt(0)}
                      </Text>
                    </View>
                  ))}
              </View>
              <WhiteBtn
                text="Settle Now"
                btnStyle="mx-6"
                // icon="checkmark-circle-outline"
                // iconPosition="left"
                onPressEvent={handleSettleGroup}
              />
            </View>
            <View className=" flex-1 screen-bg my-5">
              <Text className="h2-txt text-left mb-2">Expenses</Text>
              {expenseData?.expenses && expenseData.expenses.length > 0 ? (
                <View className="flex-col gap-2">
                  {expenseData.expenses.map((expense, index) => (
                    <Pressable
                      onLongPress={() => {
                        // toggleDelModal();
                        handleDeleteExpense(expense.id, expense.title);
                      }}
                      className="white-card rounded-xl flex-col gap-2"
                      key={index}
                    >
                      <View className="flex-row justify-between items-start">
                        <Text className="font-semibold flex-1 mr-3 text-lg text-gray-700">
                          {expense.title}
                        </Text>
                        <Text className="text-[1.6rem] font-bold dark-grey-txt shrink-0">
                          Rs. {expense.amount}
                        </Text>
                      </View>
                      <View className="flex-row justify-between">
                        <View className="flex-row gap-1 justify-start items-center">
                          <Text className="text-gray-500 text-sm">
                            Paid by:{" "}
                          </Text>
                          {/* <View className="tertiary-bg py-[0.08rem] px-[0.6rem] rounded-3xl"> */}
                          <View className="tertiary-bg py-[0.08rem] px-[0.6rem] border secondary-bdr rounded-xl">
                            <Text className="brand-txt text-sm">
                              {expense.paidBy}
                            </Text>
                          </View>
                        </View>
                        <Text className="text-gray-400 text-sm">
                          {expense.timestamp.split("T")[0]}{" "}
                        </Text>
                      </View>
                      <View className="flex-col w-full mt-1 gap-2">
                        <View className="flex-col gap-2 bg-gray-100 rounded-xl px-2 py-2">
                          <Text className="text-gray-500 text-sm">
                            Shared among:
                          </Text>

                          <View className="flex-row flex-wrap gap-2">
                            {expense.sharedAmong.length > 1 &&
                              expense.sharedAmong.map((member, index) => (
                                <View
                                  key={index}
                                  className="py-[0.3rem] px-2 border border-gray-300 rounded-xl"
                                >
                                  <Text className="grey-txt text-sm text-center">
                                    {member}
                                  </Text>
                                </View>
                              ))}
                          </View>
                        </View>
                      </View>
                    </Pressable>
                  ))}
                </View>
              ) : (
                <View>
                  <Text>No expenses</Text>
                </View>
              )}
            </View>
          </ScrollView>
          <PrimaryBtn
            text="Add Expense"
            // icon="add-circle-outline"
            // icon="add"
            // iconPosition="left"
            btnStyle="absolute right-4 bottom-6 w-fit"
            // onPressEvent={handleOpenExpenseForm}
            onPressEvent={toggleExpModal}
          />
        </View>
      ) : (
        <View className="flex-1 border-2 border-yellow-500 justify-center items-center screen-bg">
          <View className="flex-col w-full items-center justify-center mt-5 gap-3">
            <Feather name="users" size={40} color={brandColors.grey} />
            <View className="flex-col gap-1 items-center justify-center w-[70%]">
              <Text className="text-center pg-txt font-semibold text-xl">
                No group created
              </Text>
              <Text className="text-center supporting-text">
                {/* Enter name above and tap ✓ to add member */}
                Create group from 'New Group' below to track bills and expenses
              </Text>
            </View>
          </View>
          <PrimaryBtn
            text="Create Group"
            icon="add-circle-outline"
            iconPosition="left"
            onPressEvent={handlePressNewGroupBtn}
          />
        </View>
      )}
      <Modal
        isVisible={expModalVisible}
        onBackdropPress={toggleExpModal}
        onBackButtonPress={toggleExpModal}
        style={{ justifyContent: "flex-end", margin: 0 }}
      >
        <View className="bg-white rounded-t-3xl p-5" style={{ height: "80%" }}>
          <Text className="h2-txt mb-6 text-center">Add New Expense</Text>
          <View className="flex-col flex-1 justify-between">
            <View className="flex-col gap-5">
              <View className="flex-col gap-1">
                <Text className="form-label">Enter expense title</Text>
                <TextInput
                  value={expenseInfo?.expenses?.title}
                  onChangeText={handleExpenseTitle}
                  className="form-field"
                  placeholder="Eg. Restaurant Bill"
                />
                {expenseError.titleErr ? (
                  <Text className="text-red-500 text-sm">
                    {expenseError.titleErr}
                  </Text>
                ) : null}
              </View>
              <View className="flex-col gap-1">
                <Text className="form-label">Enter amount</Text>
                <TextInput
                  value={expenseInfo?.expenses?.amount}
                  onChangeText={handleExpenseAmount}
                  className="form-field"
                  placeholder="Eg. Restaurant Bill"
                />
                {expenseError.amountErr ? (
                  <Text className="text-red-500 text-sm">
                    {expenseError.amountErr}
                  </Text>
                ) : null}
              </View>
              <View>
                <Dropdown
                  data={dropdownMap}
                  labelField="label"
                  valueField="value"
                  placeholder="Who paid?"
                  value={expenseInfo.expenses.paidBy}
                  onChange={(item) =>
                    setExpenseInfo((prev) => ({
                      ...prev,
                      expenses: { ...prev.expenses, paidBy: item.value },
                    }))
                  }
                  style={{
                    borderWidth: 1,
                    borderColor: "#d1d5db",
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    backgroundColor: "white",
                  }}
                  placeholderStyle={{
                    fontSize: 14, // Smaller placeholder
                    color: "#6b7280", // Gray color
                  }}
                  selectedTextStyle={{
                    fontSize: 14, // Smaller selected text
                    color: "#374151", // Dark gray
                  }}
                  itemTextStyle={{
                    fontSize: 14, // Smaller dropdown items
                    color: "#374151",
                  }}
                  containerStyle={{
                    borderRadius: 8,
                    marginTop: 4,
                  }}
                />
              </View>
              <View className="flex-col gap-1">
                <Text className="form-label">Share expense with: </Text>
                <View className="flex-row mt-1 flex-wrap  gap-2">
                  {activeGroup &&
                    activeGroup.members.length > 1 &&
                    activeGroup.members.map((member, index) => (
                      <Pressable
                        onPress={() => handleSplitPerson(member)}
                        className={`${expenseInfo.expenses.sharedAmong.includes(member) ? "secondary-bdr tertiary-bg" : "border border-gray-200"} py-[0.4rem] px-4 rounded-full`}
                        key={index}
                      >
                        <Text className="pg-txt">{member}</Text>
                      </Pressable>
                    ))}
                </View>
              </View>
            </View>

            <View>
              <PrimaryBtn
                text="Add Expense"
                icon="add-circle-outline"
                iconPosition="left"
                onPressEvent={handleAddExpenses}
              />
              <OutlineBtn
                text="Cancel"
                btnStyle="mt-3"
                onPressEvent={toggleExpModal}
              />
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        isVisible={grpModalVisible}
        onBackdropPress={toggleGrpModal}
        onBackButtonPress={toggleGrpModal}
        style={{ justifyContent: "flex-end", margin: 0 }}
      >
        <View className="bg-white rounded-t-3xl p-5" style={{ height: "80%" }}>
          <Text className="h2-txt mb-6 text-center">Create New Group</Text>
          <View className="flex-col flex-1 justify-between">
            <View className="flex-col gap-5">
              <View className="flex-col gap-1">
                <Text className="form-label">Enter group's name</Text>
                <TextInput
                  value={groupInfo.name}
                  onChangeText={handleGroupName}
                  className="form-field"
                  placeholder="Eg. Mustang Trekking"
                />
                {groupError.groupErr ? (
                  <Text className="text-red-500 text-sm">
                    {groupError.groupErr}
                  </Text>
                ) : null}
              </View>
              <View className="flex-col gap-5">
                <View className="flex-col gap-1">
                  <Text className="form-label">Add member's name</Text>
                  <View className="flex-row gap-2">
                    <TextInput
                      value={member}
                      onChangeText={(text) => {
                        setGroupError((prev) => ({ ...prev, memberErr: "" }));
                        setMember(text);
                      }}
                      className="form-field flex-1"
                      placeholder="Eg. John"
                    />
                    <TouchableOpacity
                      onPress={handleAddMember}
                      className="py-2 px-3 secondary-bg rounded-xl"
                    >
                      {/* <Text className="btn-text font-medium text-base">Add</Text> */}
                      <Ionicons
                        name="checkmark"
                        size={24}
                        color={brandColors.brand}
                      />
                    </TouchableOpacity>
                  </View>
                  {groupError.memberErr ? (
                    <Text className="text-red-500 text-sm">
                      {groupError.memberErr}
                    </Text>
                  ) : null}
                </View>
                <View className="flex-row flex-wrap  gap-2">
                  {groupInfo.members.length > 0 ? (
                    groupInfo.members.map((member, index) => (
                      <Pressable
                        onPress={() => handleRemovePerson(member)}
                        className="py-[0.4rem] px-4 rounded-full grey-bdr"
                        key={index}
                      >
                        <Text className="pg-txt">{member}</Text>
                      </Pressable>
                    ))
                  ) : (
                    <View className="flex-col w-full items-center justify-center mt-5 gap-2">
                      <Feather
                        name="users"
                        size={36}
                        color={brandColors.grey}
                      />
                      {/* <Ionicons
                        name="people-outline"
                        size={36}
                        color={brandColors.grey}
                      /> */}
                      <View className="flex-col gap-1 items-center justify-center w-[70%]">
                        <Text className="text-center pg-txt font-semibold text-lg">
                          No members added
                        </Text>
                        <Text className="text-center supporting-text">
                          {/* Enter name above and tap ✓ to add member */}
                          Enter name and tap ✓ button above to add member
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>

            <View>
              {/* <TouchableOpacity
                onPress={() => {
                  handleAddGroup();
                }}
                className="btn-primary"
              >
                <Text className="btn-text">Create Group</Text>
              </TouchableOpacity> */}
              <PrimaryBtn
                text="Create Group"
                icon="add-circle-outline"
                iconPosition="left"
                onPressEvent={handleAddGroup}
              />
              <OutlineBtn
                text="Cancel"
                btnStyle="mt-3"
                onPressEvent={toggleGrpModal}
              />

              {/* <TouchableOpacity
                onPress={toggleGrpModal}
                className="mt-3 py-3 rounded-lg border border-gray-400"
              >
                <Text className="text-gray-700 text-center text-lg font-semibold">
                  Cancel
                </Text>
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </Modal>
      {/* <Modal
        isVisible={delModalVisible}
        onBackdropPress={toggleDelModal}
        onBackButtonPress={toggleDelModal}
      >
        <View className="w-[90%]">
          <Text>Delete Expense?</Text>
        </View>
      </Modal> */}
    </SafeAreaView>
  );
};

export default Group;

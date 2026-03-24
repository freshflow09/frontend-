import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    UserInfo:null,
};

export const userSlice  = createSlice({
    name:"user",
    initialState:initialState,
    reducers:{
        addUserInfo:(state,action)=>{
            state.UserInfo=action.payload;
        },

        updateUserInfo:(state,action)=>{},
        fetchUserInfo:(state,action)=>{}
    }
})


export const {addUserInfo} = userSlice.actions;
export default userSlice.reducer;
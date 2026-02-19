import { configureStore, createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

// ── AUTH ──────────────────────────────────────────────────────────────────────
export const loginUser    = createAsyncThunk("auth/login",    async (p, {rejectWithValue}) => { try { const {data} = await api.post("/auth/login", p); localStorage.setItem("token", data.data.token); localStorage.setItem("user", JSON.stringify(data.data.user)); return data.data; } catch(e) { return rejectWithValue(e.response?.data?.message||"Login failed"); } });
export const registerUser = createAsyncThunk("auth/register", async (p, {rejectWithValue}) => { try { const {data} = await api.post("/auth/register", p); localStorage.setItem("token", data.data.token); localStorage.setItem("user", JSON.stringify(data.data.user)); return data.data; } catch(e) { return rejectWithValue(e.response?.data?.message||"Registration failed"); } });

const stored = localStorage.getItem("user");
const authSlice = createSlice({
  name:"auth",
  initialState:{ user: stored ? JSON.parse(stored):null, token: localStorage.getItem("token")||null, loading:false, error:null },
  reducers:{
    logout(s){s.user=null;s.token=null;localStorage.removeItem("token");localStorage.removeItem("user");},
    clearError(s){s.error=null;}
  },
  extraReducers:b=>{
    b.addCase(loginUser.pending,   s=>{s.loading=true;s.error=null;})
     .addCase(loginUser.rejected,  (s,{payload})=>{s.loading=false;s.error=payload;})
     .addCase(loginUser.fulfilled, (s,{payload})=>{s.loading=false;s.user=payload.user;s.token=payload.token;})
     .addCase(registerUser.pending,  s=>{s.loading=true;s.error=null;})
     .addCase(registerUser.rejected, (s,{payload})=>{s.loading=false;s.error=payload;})
     .addCase(registerUser.fulfilled,(s,{payload})=>{s.loading=false;s.user=payload.user;s.token=payload.token;});
  }
});
export const { logout, clearError:clearAuthError } = authSlice.actions;

// ── QUESTIONNAIRE ─────────────────────────────────────────────────────────────
export const fetchQuestions    = createAsyncThunk("q/fetch",  async(_,{rejectWithValue})=>{ try{const{data}=await api.get("/questions");return data.data.questions;}catch(e){return rejectWithValue(e.response?.data?.message||"Failed");}});
export const submitQuestionnaire = createAsyncThunk("q/submit", async(answers,{rejectWithValue})=>{ try{const{data}=await api.post("/questionnaire/submit",{answers});return data.data;}catch(e){return rejectWithValue(e.response?.data?.message||"Failed");}});
export const fetchMyResult     = createAsyncThunk("q/result", async(_,{rejectWithValue})=>{ try{const{data}=await api.get("/questionnaire/result");return data.data;}catch(e){return rejectWithValue(e.response?.data?.message||"No result found");}});

const qSlice = createSlice({
  name:"questionnaire",
  initialState:{questions:[],currentIndex:0,answers:{},result:null,recommendedCourses:[],loading:false,submitLoading:false,error:null},
  reducers:{
    setAnswer(s,{payload:{questionId,selected,answer}}){s.answers[questionId]={selected,answer};},
    nextQuestion(s){if(s.currentIndex<s.questions.length-1)s.currentIndex+=1;},
    prevQuestion(s){if(s.currentIndex>0)s.currentIndex-=1;},
    resetQuestionnaire(s){s.currentIndex=0;s.answers={};s.result=null;s.recommendedCourses=[];s.error=null;},
    clearError(s){s.error=null;}
  },
  extraReducers:b=>{
    b.addCase(fetchQuestions.pending,  s=>{s.loading=true;s.error=null;})
     .addCase(fetchQuestions.rejected, (s,{payload})=>{s.loading=false;s.error=payload;})
     .addCase(fetchQuestions.fulfilled,(s,{payload})=>{s.loading=false;s.questions=payload;})
     .addCase(submitQuestionnaire.pending,  s=>{s.submitLoading=true;s.error=null;})
     .addCase(submitQuestionnaire.rejected, (s,{payload})=>{s.submitLoading=false;s.error=payload;})
     .addCase(submitQuestionnaire.fulfilled,(s,{payload})=>{s.submitLoading=false;s.result=payload.result;s.recommendedCourses=payload.recommendedCourses;})
     .addCase(fetchMyResult.pending,  s=>{s.loading=true;s.error=null;})
     .addCase(fetchMyResult.rejected, (s,{payload})=>{s.loading=false;s.error=payload;})
     .addCase(fetchMyResult.fulfilled,(s,{payload})=>{s.loading=false;s.result=payload.result;s.recommendedCourses=payload.recommendedCourses;});
  }
});
export const {setAnswer,nextQuestion,prevQuestion,resetQuestionnaire,clearError:clearQError} = qSlice.actions;

// ── COURSES ───────────────────────────────────────────────────────────────────
export const fetchCourses    = createAsyncThunk("courses/all",  async(p={},{rejectWithValue})=>{ try{const{data}=await api.get("/courses",{params:p});return data.data.courses;}catch(e){return rejectWithValue(e.response?.data?.message);}});
export const fetchCategories = createAsyncThunk("courses/cats", async(_,{rejectWithValue})=>{ try{const{data}=await api.get("/courses/categories");return data.data.categories;}catch(e){return rejectWithValue(e.response?.data?.message);}});

const coursesSlice = createSlice({
  name:"courses",
  initialState:{list:[],categories:[],loading:false,error:null},
  reducers:{},
  extraReducers:b=>{
    b.addCase(fetchCourses.pending,    s=>{s.loading=true;s.error=null;})
     .addCase(fetchCourses.rejected,   (s,{payload})=>{s.loading=false;s.error=payload;})
     .addCase(fetchCourses.fulfilled,  (s,{payload})=>{s.loading=false;s.list=payload;})
     .addCase(fetchCategories.fulfilled,(s,{payload})=>{s.categories=payload;});
  }
});

// ── ADMIN ─────────────────────────────────────────────────────────────────────
export const fetchDashboard = createAsyncThunk("admin/dash",  async(_,{rejectWithValue})=>{ try{const{data}=await api.get("/admin/dashboard");return data.data;}catch(e){return rejectWithValue(e.response?.data?.message);}});
export const fetchStudents  = createAsyncThunk("admin/studs", async(_,{rejectWithValue})=>{ try{const{data}=await api.get("/admin/students");return data.data.students;}catch(e){return rejectWithValue(e.response?.data?.message);}});
export const deleteStudent = createAsyncThunk("admin/deleteStudent",async (id, { rejectWithValue }) => {try { await api.delete(`/admin/students/${id}`);return id;} catch (e) {return rejectWithValue(e.response?.data?.message);}});

export const fetchAnalytics = createAsyncThunk("admin/anal",  async(_,{rejectWithValue})=>{ try{const{data}=await api.get("/admin/analytics");return data.data;}catch(e){return rejectWithValue(e.response?.data?.message);}});
export const fetchQs        = createAsyncThunk("admin/qs",    async(_,{rejectWithValue})=>{ try{const{data}=await api.get("/questions");return data.data.questions;}catch(e){return rejectWithValue(e.response?.data?.message);}});
export const createQuestion = createAsyncThunk("admin/cq",    async(p,{rejectWithValue})=>{ try{const{data}=await api.post("/questions",p);return data.data.question;}catch(e){return rejectWithValue(e.response?.data?.message);}});
export const updateQuestion = createAsyncThunk("admin/uq",    async({id,...p},{rejectWithValue})=>{ try{const{data}=await api.put(`/questions/${id}`,p);return data.data.question;}catch(e){return rejectWithValue(e.response?.data?.message);}});
export const deleteQuestion = createAsyncThunk("admin/dq",    async(id,{rejectWithValue})=>{ try{await api.delete(`/questions/${id}`);return id;}catch(e){return rejectWithValue(e.response?.data?.message);}});

const adminSlice = createSlice({
  name:"admin",
  initialState:{dashboard:null,students:[],analytics:null,questions:[],loading:false,error:null},
  reducers:{},
  extraReducers:b=>{
    const p=s=>{s.loading=true;s.error=null;};const r=(s,{payload})=>{s.loading=false;s.error=payload;};
    b.addCase(fetchDashboard.pending,p).addCase(fetchDashboard.rejected,r).addCase(fetchDashboard.fulfilled,(s,{payload})=>{s.loading=false;s.dashboard=payload;})
     .addCase(fetchStudents.pending,p) .addCase(fetchStudents.rejected,r) .addCase(fetchStudents.fulfilled,(s,{payload})=>{s.loading=false;s.students=payload;})
     .addCase(fetchAnalytics.pending,p).addCase(fetchAnalytics.rejected,r).addCase(fetchAnalytics.fulfilled,(s,{payload})=>{s.loading=false;s.analytics=payload;})
     .addCase(fetchQs.pending,p)       .addCase(fetchQs.rejected,r)       .addCase(fetchQs.fulfilled,(s,{payload})=>{s.loading=false;s.questions=payload;})
     .addCase(createQuestion.fulfilled,(s,{payload})=>{s.questions.push(payload);})
     .addCase(updateQuestion.fulfilled,(s,{payload})=>{const i=s.questions.findIndex(q=>q._id===payload._id);if(i>=0)s.questions[i]=payload;})
     .addCase(deleteQuestion.fulfilled,(s,{payload:id})=>{s.questions=s.questions.filter(q=>q._id!==id);})
     .addCase(deleteStudent.fulfilled,(s,{payload:id})=>{s.students=s.students.filter(student=>student._id!==id);
});
  }
});

// ── STORE ─────────────────────────────────────────────────────────────────────
const store = configureStore({
  reducer:{
    auth:    authSlice.reducer,
    questionnaire: qSlice.reducer,
    courses: coursesSlice.reducer,
    admin:   adminSlice.reducer,
  }
});

export default store;

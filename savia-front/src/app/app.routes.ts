import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { LandingPage } from './features/landing/landing-page/landing-page';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ProtectedLayout } from './layouts/protected-layout/protected-layout';
import { authGuard } from './core/guards/auth-guard';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { UserList } from './features/features-components/user-group/user-list/user-list';
import { UserForm } from './features/features-components/user-group/user-form/user-form';
import { roleGuard } from './core/guards/role-guard';
import { UserShow } from './features/features-components/user-group/user-show/user-show';
import { CreateGroup } from './features/features-components/groups/create-group/create-group';
import { ListGroup } from './features/features-components/groups/list-group/list-group';
import { JoinGroup } from './features/features-components/groups/join-group/join-group';
import { GroupDetails } from './features/features-components/groups/group-details/group-details';
import { AiTool } from './features/ai-tool/ai-tool';
import { StudentManagement } from './features/features-components/professor/student-management/student-management';
import { Profile } from './features/features-components/profile-group/profile/profile';
import { ProfileEdit } from './features/features-components/profile-group/profile-edit/profile-edit';
import { OnboardingLayout } from './layouts/onboarding-layout-component/onboarding-layout-component';
import { ProfileOnboarding } from './features/features-components/profile-group/profile-onboarding/profile-onboarding';
import { StudentManualGrades } from './features/features-components/student-manual-grades/student-manual-grades';
import { StudentGroups } from './features/features-components/student-groups/student-groups';
import { StudentGroupDetails } from './features/features-components/student-group-details/student-group-details';
import { TutoringAgent } from './features/features-components/tutoring-agent/tutoring-agent';

export const routes: Routes = [
  // public routes
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', redirectTo: 'landing', pathMatch: 'full' },
      { path: 'landing', component: LandingPage },
      { path: 'auth/login', component: Login },
      { path: 'auth/register', component: Register },
    ],
  },
  // onboarding routes
  {
    path: 'profile/onboarding',
    component: OnboardingLayout,
    canActivate: [authGuard],
    children: [
      { path: '', component: ProfileOnboarding },
    ],
  },

  // protected routes
  {
    path: '',
    component: ProtectedLayout,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: '', redirectTo: 'users', pathMatch: 'full' },

      //ai
      { path: 'ai', component: AiTool },

      //users
      { path: 'users', component: UserList },
      {
        path: 'users/create',
        component: UserForm,
        canActivate: [roleGuard],
        data: { roles: ['super_admin'] },
      },
      {
        path: 'users/edit/:id',
        component: UserForm,
        canActivate: [roleGuard],
        data: { roles: ['super_admin'] },
      },
      {
        path: 'users/:id',
        component: UserShow,
        canActivate: [roleGuard],
        data: { roles: ['super_admin'] },
      },

      //profiles
      { path: 'profile', component: Profile }, // -> /profile (Muestra el perfil del usuario logueado)
      { path: 'profile/:id', component: Profile }, // -> /profile/1 (Muestra el perfil de otro usuario)
      { path: 'profile/edit/:id', component: ProfileEdit },

      {
        path: 'create-groups',
        component: CreateGroup,
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'admin', 'profesor', 'Profesor'] },
      },
      {
        path: 'list-groups',
        component: ListGroup,
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'admin', 'profesor', 'Profesor'] },
      },
      {
        path: 'join-group',
        component: JoinGroup,
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'admin', 'profesor', 'estudiante'] },
      },
      {
        path: 'group-details/:id',
        component: GroupDetails,
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'admin', 'profesor', 'estudiante'] },
      },
      {
        path: 'student-management',
        component: StudentManagement,
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'admin', 'profesor'] },
      },
      {
        path: 'student-manual-grades',
        component: StudentManualGrades,
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'admin', 'profesor'] },
      },
      {
        path: 'ai-teaching-assistant',
        component: TutoringAgent,
        canActivate: [roleGuard],
        data: { roles: ['super_admin', 'admin', 'profesor', 'estudiante'] },
      },
      // student groups
      {
        path: 'student-groups',
        children: [
          { path: '', component: StudentGroups },
          { path: ':id', component: StudentGroupDetails },
        ],
      }
    ],
  },
];


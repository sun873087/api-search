/**
 * 用戶相關的類型定義
 */

// 用戶資訊
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  displayName: string;
  bio?: string;
  role: UserRole;
  status: UserStatus;
  preferences: UserPreferences;
  statistics: UserStatistics;
  createdAt: string;
  lastLoginAt: string;
  emailVerified: boolean;
  profileComplete: boolean;
}

// 用戶角色
export type UserRole = 'user' | 'developer' | 'provider' | 'admin' | 'moderator';

// 用戶狀態
export type UserStatus = 'active' | 'inactive' | 'banned' | 'pending';

// 用戶偏好設定
export interface UserPreferences {
  language: 'zh-TW' | 'zh-CN' | 'en' | 'ja' | 'ko';
  timezone: string;
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  dashboard: DashboardSettings;
}

// 通知設定
export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  types: {
    newAPI: boolean;
    apiUpdates: boolean;
    security: boolean;
    marketing: boolean;
    community: boolean;
  };
}

// 隱私設定
export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  showEmail: boolean;
  showActivity: boolean;
  allowSearch: boolean;
}

// 儀表板設定
export interface DashboardSettings {
  layout: 'grid' | 'list';
  itemsPerPage: number;
  showStats: boolean;
  defaultView: 'favorites' | 'recent' | 'popular';
}

// 用戶統計
export interface UserStatistics {
  totalAPIsUsed: number;
  totalAPIsPublished: number;
  totalFavorites: number;
  totalReviews: number;
  averageRating: number;
  joinedDays: number;
  lastActivity: string;
}

// 用戶個人資料
export interface UserProfile {
  user: User;
  socialLinks: SocialLink[];
  skills: string[];
  interests: string[];
  location?: UserLocation;
  company?: string;
  website?: string;
}

// 社交連結
export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  verified: boolean;
}

export type SocialPlatform = 'github' | 'linkedin' | 'twitter' | 'website' | 'blog';

// 用戶位置
export interface UserLocation {
  country: string;
  city: string;
  timezone: string;
}

// 用戶收藏
export interface UserFavorite {
  id: string;
  userId: string;
  apiId: string;
  createdAt: string;
  tags?: string[];
  notes?: string;
}

// 用戶評論
export interface UserReview {
  id: string;
  userId: string;
  apiId: string;
  rating: number;
  title: string;
  content: string;
  pros?: string[];
  cons?: string[];
  createdAt: string;
  updatedAt: string;
  helpful: number;
  reported: boolean;
}

// 用戶活動
export interface UserActivity {
  id: string;
  userId: string;
  type: ActivityType;
  entityType: 'api' | 'review' | 'favorite' | 'follow';
  entityId: string;
  metadata: Record<string, any>;
  timestamp: string;
}

export type ActivityType = 
  | 'viewed'
  | 'favorited'
  | 'unfavorited'
  | 'reviewed'
  | 'tested'
  | 'shared'
  | 'published'
  | 'updated'
  | 'followed'
  | 'unfollowed';

// 用戶關注
export interface UserFollow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: string;
}

// 用戶通知
export interface UserNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  createdAt: string;
  expiresAt?: string;
}

export type NotificationType = 
  | 'system'
  | 'security'
  | 'api_update'
  | 'new_follower'
  | 'new_review'
  | 'api_approved'
  | 'api_rejected'
  | 'maintenance';

// 用戶 API 金鑰
export interface UserAPIKey {
  id: string;
  userId: string;
  name: string;
  key: string;
  permissions: APIKeyPermission[];
  rateLimit: number;
  expiresAt?: string;
  lastUsedAt?: string;
  createdAt: string;
  active: boolean;
}

export type APIKeyPermission = 'read' | 'write' | 'admin';

// 用戶訂閱
export interface UserSubscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  trialEnd?: string;
  metadata?: Record<string, any>;
}

export type SubscriptionPlan = 'free' | 'basic' | 'pro' | 'enterprise';
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'unpaid' | 'trialing';
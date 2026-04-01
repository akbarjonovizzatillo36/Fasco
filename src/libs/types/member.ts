import { Types } from 'mongoose';
import { MemberStatus, MemberType } from '../enums/member.enum';
import { Request } from 'express';
import { Session } from 'express-session';

export interface Member {
  _id: Types.ObjectId | string;
  memberNick: string;
  memberPhone: string;
  memberPassword: string;
  memberType: string;
  memberStatus: string;
  memberAddress?: string;   // ← QO'SHILDI
  memberDesc?: string;      // ← QO'SHILDI
  memberImage?: string;     // ← QO'SHILDI
  memberPoints: number;
}

export interface MemberInput {
  memberType?: MemberType;
  memberStatus?: MemberStatus;
  memberNick: string;
  memberPhone: string;
  memberPassword: string;
  memberAddress?: string;
  memberDesc?: string;
  memberImage?: string;
  memberPoints?: number;
}

export interface LoginInput {
  memberNick: string;
  memberPassword: string;
}

export interface AdminRequest extends Request {
  member: Member;
  session: Session & { member: Member };
  file: Express.Multer.File;
  files: Express.Multer.File[];
}
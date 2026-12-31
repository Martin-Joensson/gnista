/*
  Warnings:

  - You are about to drop the column `sourceType` on the `Post` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "UserType" AS ENUM ('USER', 'GNISTA');

-- AlterTable
ALTER TABLE "Post" DROP COLUMN "sourceType";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "type" "UserType" NOT NULL DEFAULT 'USER';

-- DropEnum
DROP TYPE "SourceType";

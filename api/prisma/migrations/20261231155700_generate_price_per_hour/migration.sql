-- AlterTable
ALTER TABLE "Course" DROP COLUMN "pricePerHour",
ADD COLUMN "pricePerHour" REAL GENERATED ALWAYS AS ("price" / "hours") STORED;

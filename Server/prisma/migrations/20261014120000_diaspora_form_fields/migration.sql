-- AlterTable
ALTER TABLE "DiasporaSubmission" ADD COLUMN     "about" TEXT,
ADD COLUMN     "ageBracket" TEXT,
ADD COLUMN     "giveBack" TEXT,
ADD COLUMN     "hopes" TEXT,
ALTER COLUMN "interest" DROP NOT NULL;

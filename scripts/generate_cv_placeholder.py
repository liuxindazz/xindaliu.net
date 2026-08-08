from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "cv" / "Xinda_Liu_CV.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

font_path = Path(r"C:\Windows\Fonts\msyh.ttc")
font_bold_path = Path(r"C:\Windows\Fonts\msyhbd.ttc")
if font_path.exists():
    pdfmetrics.registerFont(TTFont("SiteSans", str(font_path)))
    pdfmetrics.registerFont(TTFont("SiteSansBold", str(font_bold_path if font_bold_path.exists() else font_path)))
    regular_font = "SiteSans"
    bold_font = "SiteSansBold"
else:
    regular_font = "Helvetica"
    bold_font = "Helvetica-Bold"

navy = HexColor("#243447")
gold = HexColor("#B88A44")
ink = HexColor("#27313D")
muted = HexColor("#66717E")
line = HexColor("#E3E7EB")
paper = HexColor("#FFFFFF")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="NameCN", fontName=bold_font, fontSize=25, leading=30, textColor=paper, spaceAfter=2))
styles.add(ParagraphStyle(name="NameEN", fontName=regular_font, fontSize=11, leading=16, textColor=HexColor("#D5DDE4")))
styles.add(ParagraphStyle(name="Section", fontName=bold_font, fontSize=8.5, leading=12, textColor=gold, tracking=1.2, spaceBefore=8, spaceAfter=8))
styles.add(ParagraphStyle(name="Body", fontName=regular_font, fontSize=8.6, leading=15, textColor=ink, spaceAfter=7))
styles.add(ParagraphStyle(name="BodyMuted", fontName=regular_font, fontSize=7.8, leading=13, textColor=muted, spaceAfter=6))
styles.add(ParagraphStyle(name="Label", fontName=bold_font, fontSize=8.2, leading=13, textColor=ink, alignment=TA_LEFT))
styles.add(ParagraphStyle(name="Notice", fontName=regular_font, fontSize=7.6, leading=13, textColor=HexColor("#765D3B"), backColor=HexColor("#F6F0E6"), borderPadding=9, borderRadius=5))

doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=A4,
    rightMargin=19 * mm,
    leftMargin=19 * mm,
    topMargin=16 * mm,
    bottomMargin=15 * mm,
    title="Xinda Liu - CV Placeholder",
    author="Xinda Liu Academic Website",
)

story = []
header = Table(
    [[Paragraph("刘鑫达", styles["NameCN"]), Paragraph("CURRICULUM VITAE", ParagraphStyle(name="HeaderLabel", fontName=bold_font, fontSize=7.5, textColor=gold, alignment=2, tracking=1.5))],
     [Paragraph("Xinda Liu", styles["NameEN"]), Paragraph("Northwest University", ParagraphStyle(name="HeaderOrg", fontName=regular_font, fontSize=8.2, textColor=HexColor("#D5DDE4"), alignment=2))]],
    colWidths=[92 * mm, 75 * mm],
)
header.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, -1), navy),
    ("BOX", (0, 0), (-1, -1), 0, navy),
    ("LEFTPADDING", (0, 0), (-1, -1), 14),
    ("RIGHTPADDING", (0, 0), (-1, -1), 14),
    ("TOPPADDING", (0, 0), (-1, 0), 14),
    ("BOTTOMPADDING", (0, 1), (-1, 1), 13),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
]))
story.extend([header, Spacer(1, 9 * mm)])

story.append(Paragraph("待替换说明  PLACEHOLDER NOTICE", styles["Section"]))
story.append(Paragraph("这是网站交付所附的有效 PDF 占位简历，用于避免导航中的 CV 链接失效。发布网站前，请用刘鑫达老师已核实的正式简历替换本文件；网站代码无需修改。", styles["Notice"]))
story.append(Spacer(1, 5 * mm))

story.append(Paragraph("个人信息  PROFILE", styles["Section"]))
profile_table = Table([
    [Paragraph("单位", styles["Label"]), Paragraph("西北大学 / Northwest University", styles["Body"])],
    [Paragraph("身份", styles["Label"]), Paragraph("西北大学教师 / Faculty Member", styles["Body"])],
    [Paragraph("研究方向", styles["Label"]), Paragraph("智能体、拓展现实、人机交互、三维视觉与数智文化遗产", styles["Body"])],
    [Paragraph("联系方式", styles["Label"]), Paragraph("请在正式简历和 src/data/profile.yml 中替换", styles["BodyMuted"])],
], colWidths=[25 * mm, 142 * mm])
profile_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LINEBELOW", (0, 0), (-1, -1), 0.4, line),
    ("TOPPADDING", (0, 0), (-1, -1), 6),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
]))
story.append(profile_table)
story.append(Spacer(1, 4 * mm))

sections = [
    ("教育经历  EDUCATION", "请按时间倒序填写已核实的学位、学校、院系、专业与起止时间。"),
    ("工作经历  APPOINTMENTS", "请填写西北大学及其他机构中的已核实任职信息。"),
    ("代表性论文  SELECTED PUBLICATIONS", "请从正式论文列表中选择代表性成果，并保持作者顺序、通讯作者标记、期刊或会议名称及年份准确。"),
    ("科研项目  RESEARCH PROJECTS", "请填写项目名称、来源、编号、经费、起止时间与本人角色；注意区分牵头、主持、参与和合作关系。"),
    ("教学与学术服务  TEACHING & SERVICE", "请填写主讲课程、课程建设、科研训练及已核实的会议、期刊和学术组织服务。"),
]
for heading, body in sections:
    story.append(Paragraph(heading, styles["Section"]))
    story.append(Paragraph(body, styles["BodyMuted"]))
    story.append(Spacer(1, 2 * mm))


def draw_page(canvas, document):
    canvas.saveState()
    width, _ = A4
    canvas.setStrokeColor(line)
    canvas.line(19 * mm, 11 * mm, width - 19 * mm, 11 * mm)
    canvas.setFont(regular_font, 6.8)
    canvas.setFillColor(muted)
    canvas.drawString(19 * mm, 6.8 * mm, "Xinda Liu Academic Website · CV Placeholder")
    canvas.drawRightString(width - 19 * mm, 6.8 * mm, f"Page {document.page}")
    canvas.restoreState()


doc.build(story, onFirstPage=draw_page, onLaterPages=draw_page)
print(OUTPUT)

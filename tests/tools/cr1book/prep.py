from PIL import Image, ImageFilter
import sys
for f in sys.argv[1:]:
    im=Image.open('pg/'+f).filter(ImageFilter.MedianFilter(3)); im=im.resize((im.width*2,im.height*2),Image.LANCZOS); im.save('pp/'+f)

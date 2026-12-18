from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField
from wtforms.validators import InputRequired, Length


class CommentForm(FlaskForm):
    message = TextAreaField("message", validators=[InputRequired(), Length(max=1000)])
